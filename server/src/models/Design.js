const mongoose = require('mongoose');

const designSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Design title is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['bus-exterior', '3d-bus', 'interior-name-board', 'digital-name-board'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    imageUrl: {
      type: String,
      required: [true, 'Primary image URL is required'],
    },
    // Multi-angle gallery images: minimum 5 views (front, left profile, right profile, rear, closeups)
    images: {
      type: [String],
      default: [],
    },
    // Optional video walk-around / 360 preview URL or uploaded file path
    videoUrl: {
      type: String,
      default: '',
    },
    specifications: {
      type: [String],
      default: [],
    },
    clientName: {
      type: String,
      default: 'Confidential Client',
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

designSchema.methods.getAllImages = function () {
  if (this.images && this.images.length > 0) {
    return this.images;
  }
  return this.imageUrl ? [this.imageUrl] : [];
};

module.exports = mongoose.model('Design', designSchema);
