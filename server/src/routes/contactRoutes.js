const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const {
  submitContact,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// Rate limiting for contact form submissions
const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 10, // 10 enquiries per 10 minutes per IP
  message: {
    success: false,
    message: 'Too many enquiries sent from this IP. Please try again after a few minutes.',
  },
});

// Public contact submission
router.post('/', contactLimiter, submitContact);

// Protected Admin enquiry management
router.get('/', protect, getEnquiries);
router.put('/:id', protect, updateEnquiryStatus);
router.delete('/:id', protect, deleteEnquiry);

module.exports = router;
