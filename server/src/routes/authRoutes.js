const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const {
  register,
  login,
  getMe,
  getAuthStatus,
  forgotPassword,
  resetPassword,
  getAdmins,
  createAdmin,
  deleteAdmin,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Rate limiting for sensitive auth routes (serverless-safe IP extraction)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 requests per window
  validate: { ip: false, trustProxy: false },
  keyGenerator: (req) =>
    req.headers['x-nf-client-connection-ip'] ||
    (req.headers['x-forwarded-for'] && String(req.headers['x-forwarded-for']).split(',')[0].trim()) ||
    req.ip ||
    'unknown',
  message: {
    success: false,
    message: 'Too many login attempts. Please try again after 15 minutes.',
  },
});

router.get('/status', getAuthStatus);
router.post('/register', register);
router.post('/login', authLimiter, login);
router.get('/me', protect, getMe);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password/:resetToken', resetPassword);

// Admin Account Management (Protected)
router.get('/admins', protect, getAdmins);
router.post('/admins', protect, createAdmin);
router.delete('/admins/:id', protect, deleteAdmin);

module.exports = router;
