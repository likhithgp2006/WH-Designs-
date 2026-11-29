const Design = require('../models/Design');
const Enquiry = require('../models/Enquiry');

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Private (Admin)
exports.getStats = async (req, res, next) => {
  try {
    const totalDesigns = await Design.countDocuments();
    const totalEnquiries = await Enquiry.countDocuments();
    const newEnquiries = await Enquiry.countDocuments({ status: 'new' });

    const busDesigns = await Design.countDocuments({ category: { $in: ['bus-exterior', '3d-bus'] } });
    const interiorBoards = await Design.countDocuments({ category: 'interior-name-board' });
    const digitalBoards = await Design.countDocuments({ category: 'digital-name-board' });

    res.status(200).json({
      success: true,
      data: {
        totalDesigns,
        totalEnquiries,
        newEnquiries,
        categories: {
          'bus-exterior': busDesigns,
          '3d-bus': busDesigns,
          'interior-name-board': interiorBoards,
          'digital-name-board': digitalBoards,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
