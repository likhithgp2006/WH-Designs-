const express = require('express');
const router = express.Router();
const {
  getDesigns,
  getDesignById,
  createDesign,
  updateDesign,
  deleteDesign,
} = require('../controllers/designController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Accept primary image, gallery images (up to 15 files), and an optional video file
const designUploadFields = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'galleryImages', maxCount: 15 },
  { name: 'video', maxCount: 1 },
]);

// Public routes
router.get('/', getDesigns);
router.get('/:id', getDesignById);

// Protected Admin routes
router.post('/', protect, designUploadFields, createDesign);
router.put('/:id', protect, designUploadFields, updateDesign);
router.delete('/:id', protect, deleteDesign);

module.exports = router;
