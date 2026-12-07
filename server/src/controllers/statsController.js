const { fetchDesignsFromSupabase } = require('../config/supabaseClient');

// @desc    Get dashboard statistics from Supabase
// @route   GET /api/stats
// @access  Private (Admin)
exports.getStats = async (req, res) => {
  try {
    let designs = [];
    try {
      designs = await fetchDesignsFromSupabase();
    } catch (sbErr) {
      console.warn('[Stats Supabase Warning]:', sbErr.message);
    }

    const totalDesigns = designs.length;
    const busDesigns = designs.filter(
      (d) => d.category === 'bus-exterior' || d.category === '3d-bus'
    ).length;
    const interiorBoards = designs.filter((d) => d.category === 'interior-name-board').length;
    const digitalBoards = designs.filter((d) => d.category === 'digital-name-board').length;

    res.status(200).json({
      success: true,
      data: {
        totalDesigns,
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
