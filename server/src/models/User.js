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

// Helper for Layer 1 Encryption: Pre-hash with SHA-256 then HMAC-SHA256 using server pepper
function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value || '')).digest('hex');
}

function pepperPassword(plainOrSha) {
  return crypto.createHmac('sha256', PEPPER_KEY).update(plainOrSha).digest('hex');
}

// Multi-layer encryption pre-save hook (SHA-256 -> HMAC-SHA256 -> 12-round Bcrypt)
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const sha = sha256Hex(this.password);
  const peppered = pepperPassword(sha);
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(peppered, salt);
  next();
});

// Multi-layer comparison supporting both SHA-256 client hashes and legacy hashes
userSchema.methods.matchPassword = async function (enteredValue, isSha256 = false) {
  const candidateSha = isSha256 ? String(enteredValue || '').toLowerCase() : sha256Hex(enteredValue);

  // Test SHA-256 + HMAC-SHA256 + Bcrypt
  const pepperedSha = pepperPassword(candidateSha);
  if (await bcrypt.compare(pepperedSha, this.password)) return true;

  if (!isSha256) {
    // Test legacy HMAC-SHA256(plain) + Bcrypt
    const pepperedLegacy = pepperPassword(enteredValue);
    if (await bcrypt.compare(pepperedLegacy, this.password)) return true;

    // Fallback to legacy single bcrypt
    if (await bcrypt.compare(enteredValue, this.password)) return true;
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
