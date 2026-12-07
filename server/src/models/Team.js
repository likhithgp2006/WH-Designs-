const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Team member name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      enum: ['manager', 'head-designer', 'assistant-designer'],
      default: 'head-designer',
    },
    photoUrl: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      required: [true, 'Bio is required'],
      trim: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    email: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
    },
    socialLinks: {
      instagram: {
        type: String,
        default: '',
        trim: true,
      },
    },
    languages: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Team', teamSchema);
