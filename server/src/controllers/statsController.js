const Design = require('../models/Design');
const Enquiry = require('../models/Enquiry');

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Private (Admin)
exports.getStats = async (req, res, next) => {
  try {
    let totalDesigns = 0;
    let totalEnquiries = 0;
    let newEnquiries = 0;
    let busDesigns = 0;
    let interiorBoards = 0;
    let digitalBoards = 0;

    try {
      totalDesigns = await Design.countDocuments();
      totalEnquiries = await Enquiry.countDocuments();
      newEnquiries = await Enquiry.countDocuments({ status: 'new' });
      busDesigns = await Design.countDocuments({ category: { $in: ['bus-exterior', '3d-bus'] } });
      interiorBoards = await Design.countDocuments({ category: 'interior-name-board' });
      digitalBoards = await Design.countDocuments({ category: 'digital-name-board' });
    } catch (dbErr) {
      console.warn('[Stats DB Warning]:', dbErr.message);
    }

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
    res.status(200).json({
      success: true,
      data: {
        totalDesigns: 0,
        totalEnquiries: 0,
        newEnquiries: 0,
        categories: {
          'bus-exterior': 0,
          '3d-bus': 0,
          'interior-name-board': 0,
          'digital-name-board': 0,
        },
      },
    });
  }
};
