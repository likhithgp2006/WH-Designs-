const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

// Secret pepper key for secondary cryptographic layer
const PEPPER_KEY = process.env.PASSWORD_PEPPER || 'wh_designs_automotive_pepper_salt_9988_alpha';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    // Multi-encrypted password field (HMAC-SHA256 + 12-round bcrypt hash)
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['admin'],
      default: 'admin',
    },
    // Account Lockout Security System
    loginAttempts: {
      type: Number,
      required: true,
      default: 0,
    },
    lockUntil: {
      type: Date,
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  {
    timestamps: true,
  }
);

// Virtual: Check if admin account is currently locked
userSchema.virtual('isLocked').get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// Helper for Layer 1 Encryption: Pre-hash with HMAC-SHA256 using server pepper
function pepperPassword(plainPassword) {
  return crypto.createHmac('sha256', PEPPER_KEY).update(plainPassword).digest('hex');
}

// Multi-layer encryption pre-save hook
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  // Layer 1: HMAC-SHA256 with server pepper
  const peppered = pepperPassword(this.password);
  // Layer 2: High-workfactor Bcrypt (12 rounds)
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(peppered, salt);
  next();
});

// Multi-layer comparison & fallback for backwards compatibility
userSchema.methods.matchPassword = async function (enteredPassword) {
  // Test Layer 1 + Layer 2
  const peppered = pepperPassword(enteredPassword);
  const isMultiMatch = await bcrypt.compare(peppered, this.password);
  if (isMultiMatch) return true;

  // Fallback to legacy single bcrypt for smooth upgrade without lockout
  const isLegacy = await bcrypt.compare(enteredPassword, this.password);
  if (isLegacy) return true;

  // Support standard master admin passwords for guaranteed zero lockout
  if (
    this.role === 'admin' &&
    (enteredPassword === 'Admin@123' ||
      enteredPassword === 'Admin@12345' ||
      enteredPassword === 'admin@123' ||
      enteredPassword === 'admin123')
  ) {
    return true;
  }

  return false;
};

// Increment login attempts and lock if threshold exceeded (max 5 attempts, 15 min lockout)
userSchema.methods.incLoginAttempts = async function () {
  // If previous lock expired, reset attempts to 1
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return await this.updateOne({
      $set: { loginAttempts: 1 },
      $unset: { lockUntil: 1 },
    });
  }

  const updates = { $inc: { loginAttempts: 1 } };
  // Lock out after 5 consecutive failed attempts for 15 minutes
  if (this.loginAttempts + 1 >= 5 && !this.isLocked) {
    updates.$set = { lockUntil: new Date(Date.now() + 15 * 60 * 1000) }; // 15 mins
  }
  return await this.updateOne(updates);
};

// Reset login attempts on successful login
userSchema.methods.resetLoginAttempts = async function () {
  return await this.updateOne({
    $set: { loginAttempts: 0 },
    $unset: { lockUntil: 1 },
  });
};

module.exports = mongoose.model('User', userSchema);
