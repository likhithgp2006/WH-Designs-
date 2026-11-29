const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    service: {
      type: String,
      required: [true, 'Service type is required'],
      enum: [
        'Bus Exterior Body Designs',
        'Exterior Body Graphic Designs',
        'Digital Name Board Designs',
        'Complete Fleet Package',
        '3D Bus Designs',
        'Bus Interior Name Boards',
        'Digital Name Board Designs',
        'Custom Package / Consultation',
      ],
      default: 'Bus Exterior Body Designs',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
    },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
