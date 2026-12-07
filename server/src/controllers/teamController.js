const { officialTeam } = require('../seed');
const {
  fetchTeamFromSupabase,
  fetchTeamMemberByIdFromSupabase,
  upsertTeamInSupabase,
  deleteTeamInSupabase,
} = require('../config/supabaseClient');

// @desc    Get all team members sorted by order
// @route   GET /api/team
// @access  Public
exports.getTeam = async (req, res) => {
  try {
    let team = [];
    try {
      team = await fetchTeamFromSupabase();
    } catch (sbErr) {
      console.warn('[Team Supabase Warning]:', sbErr.message);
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
    const member = await fetchTeamMemberByIdFromSupabase(req.params.id);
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
    const { name, role, position, bio, phone, email, instagram, order, languages } = req.body;

    let photoUrl = req.body.photoUrl || '';
    if (req.file) {
      photoUrl = `/uploads/${req.file.filename}`;
    }

    const member = await upsertTeamInSupabase({
      _id: `team-${Date.now()}`,
      name,
      role,
      position: position || 'head-designer',
      bio,
      phone: phone || '',
      email: email || '',
      photoUrl,
      languages: Array.isArray(languages) ? languages : [],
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
    const existing = await fetchTeamMemberByIdFromSupabase(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found',
      });
    }

    const { name, role, position, bio, phone, email, instagram, order, languages } = req.body;
    const merged = {
      ...existing,
      _id: req.params.id,
      name: name !== undefined ? name : existing.name,
      role: role !== undefined ? role : existing.role,
      position: position !== undefined ? position : existing.position,
      bio: bio !== undefined ? bio : existing.bio,
      phone: phone !== undefined ? phone : existing.phone,
      email: email !== undefined ? email : existing.email,
      order: order !== undefined ? parseInt(order, 10) : existing.order,
      languages: languages !== undefined ? languages : existing.languages,
      photoUrl: req.file
        ? `/uploads/${req.file.filename}`
        : req.body.photoUrl !== undefined
        ? req.body.photoUrl
        : existing.photoUrl,
      socialLinks: {
        ...(existing.socialLinks || {}),
        ...(instagram !== undefined ? { instagram } : {}),
        ...(req.body?.socialLinks?.instagram !== undefined ? { instagram: req.body.socialLinks.instagram } : {}),
      },
    };

    const updated = await upsertTeamInSupabase(merged);

    res.status(200).json({
      success: true,
      message: 'Team member updated successfully',
      data: updated,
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
    await deleteTeamInSupabase(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Team member deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
