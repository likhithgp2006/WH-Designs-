const Team = require('../models/Team');
const { officialTeam } = require('../seed');
const fs = require('fs');
const path = require('path');

// @desc    Get all team members sorted by order
// @route   GET /api/team
// @access  Public
exports.getTeam = async (req, res, next) => {
  try {
    let team = [];
    try {
      team = await Team.find().sort({ order: 1, createdAt: 1 });
    } catch (dbErr) {
      console.warn('[Team DB Warning]:', dbErr.message);
    }

    if (!team || team.length === 0) {
      team = officialTeam;
    }

    res.status(200).json({
      success: true,
      count: team.length,
      data: team,
    });
  } catch (error) {
    res.status(200).json({
      success: true,
      count: officialTeam.length,
      data: officialTeam,
    });
  }
};

// @desc    Get single team member
// @route   GET /api/team/:id
// @access  Public
exports.getTeamMemberById = async (req, res, next) => {
  try {
    const member = await Team.findById(req.params.id);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found',
      });
    }
    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new team member
// @route   POST /api/team
// @access  Private (Admin)
exports.createTeamMember = async (req, res, next) => {
  try {
    const { name, role, position, bio, phone, email, instagram, order } = req.body;

    let photoUrl = req.body.photoUrl || '';
    if (req.file) {
      photoUrl = `/uploads/${req.file.filename}`;
    }

    const member = await Team.create({
      name,
      role,
      position: position || 'head-designer',
      bio,
      phone: phone || '',
      email: email || '',
      photoUrl,
      socialLinks: {
        instagram: instagram || req.body?.socialLinks?.instagram || '',
      },
      order: order !== undefined ? parseInt(order, 10) : 0,
    });

    res.status(201).json({
      success: true,
      message: 'Team member added successfully',
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update team member
// @route   PUT /api/team/:id
// @access  Private (Admin)
exports.updateTeamMember = async (req, res, next) => {
  try {
    let member = await Team.findById(req.params.id);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found',
      });
    }

    const { name, role, position, bio, phone, email, instagram, order } = req.body;
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (role !== undefined) updateData.role = role;
    if (position !== undefined) updateData.position = position;
    if (bio !== undefined) updateData.bio = bio;
    if (phone !== undefined) updateData.phone = phone;
    if (email !== undefined) updateData.email = email;
    if (order !== undefined) updateData.order = parseInt(order, 10);

    if (instagram !== undefined) {
      updateData.socialLinks = {
        ...(member.socialLinks ? member.socialLinks.toObject() : {}),
        instagram,
      };
    } else if (req.body?.socialLinks?.instagram !== undefined) {
      updateData.socialLinks = {
        ...(member.socialLinks ? member.socialLinks.toObject() : {}),
        instagram: req.body.socialLinks.instagram,
      };
    }

    if (req.file) {
      updateData.photoUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.photoUrl !== undefined) {
      updateData.photoUrl = req.body.photoUrl;
    }

    member = await Team.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Team member updated successfully',
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete team member
// @route   DELETE /api/team/:id
// @access  Private (Admin)
exports.deleteTeamMember = async (req, res, next) => {
  try {
    const member = await Team.findById(req.params.id);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found',
      });
    }

    // Clean up local uploaded file if present
    if (member.photoUrl && member.photoUrl.startsWith('/uploads/')) {
      const filename = path.basename(member.photoUrl);
      const filePath = path.join(__dirname, '../../uploads', filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (unlinkErr) {
          console.warn('[Team Controller] Could not delete photo file:', unlinkErr.message);
        }
      }
    }

    await Team.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Team member deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
