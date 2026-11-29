const express = require('express');
const router = express.Router();
const {
  getTeam,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public route to fetch team
router.get('/', getTeam);
router.get('/:id', getTeamMemberById);

// Protected Admin routes with photo upload
router.post('/', protect, upload.single('photo'), createTeamMember);
router.put('/:id', protect, upload.single('photo'), updateTeamMember);
router.delete('/:id', protect, deleteTeamMember);

module.exports = router;
