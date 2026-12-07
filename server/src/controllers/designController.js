const Design = require('../models/Design');
const {
  fetchDesignsFromSupabase,
  fetchDesignByIdFromSupabase,
  upsertDesignInSupabase,
  deleteDesignInSupabase,
} = require('../config/supabaseClient');

// @desc    Get all designs (supports ?category=, ?search=, ?featured=, ?limit=, ?page=)
// @route   GET /api/designs
// @access  Public
exports.getDesigns = async (req, res) => {
  try {
    const { category, search, limit, page, featured } = req.query;
    let designs = [];

    try {
      designs = await fetchDesignsFromSupabase();
    } catch (sbErr) {
      console.warn('[Designs Supabase Warning]:', sbErr.message);
      if (Design.db?.readyState === 1) {
        designs = await Design.find({}).sort({ createdAt: -1 });
      }
    }

    if (category && category !== 'all') {
      designs = designs.filter((d) => d.category === category);
    }

    if (featured === 'true') {
      designs = designs.filter((d) => d.featured);
    }

    if (search) {
      const q = String(search).toLowerCase().trim();
      designs = designs.filter(
        (d) =>
          (d.title && d.title.toLowerCase().includes(q)) ||
          (d.description && d.description.toLowerCase().includes(q)) ||
          (d.clientName && d.clientName.toLowerCase().includes(q))
      );
    }

    const total = designs.length;
    if (limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 6;
      const skip = (pageNum - 1) * limitNum;
      designs = designs.slice(skip, skip + limitNum);
    }

    res.status(200).json({
      success: true,
      count: designs.length,
      total,
      data: designs,
    });
  } catch (error) {
    res.status(200).json({
      success: true,
      count: 0,
      total: 0,
      data: [],
    });
  }
};

// @desc    Get single design by ID
// @route   GET /api/designs/:id
// @access  Public
exports.getDesignById = async (req, res, next) => {
  try {
    let design = null;
    try {
      design = await fetchDesignByIdFromSupabase(req.params.id);
    } catch (sbErr) {
      console.warn('[Design By ID Supabase Warning]:', sbErr.message);
    }

    if (!design && Design.db?.readyState === 1) {
      design = await Design.findById(req.params.id).catch(() => null);
    }

    if (!design) {
      return res.status(404).json({
        success: false,
        message: 'Design not found',
      });
    }

    res.status(200).json({
      success: true,
      data: design,
    });
  } catch (error) {
    next(error);
  }
};

function parseDesignPayload(req) {
  const { _id, id, title, category, description, specifications, clientName, featured, images, videoUrl: inputVideoUrl } =
    req.body;

  let imageUrl = req.body.imageUrl || '';
  let videoUrl = inputVideoUrl || '';

  if (req.files) {
    if (req.files.image && req.files.image[0]) {
      imageUrl = `/uploads/${req.files.image[0].filename}`;
    }
    if (req.files.video && req.files.video[0]) {
      videoUrl = `/uploads/${req.files.video[0].filename}`;
    }
  } else if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }

  let imagesArray = [];
  if (images) {
    if (Array.isArray(images)) {
      imagesArray = images.filter(Boolean);
    } else if (typeof images === 'string') {
      try {
        const parsed = JSON.parse(images);
        if (Array.isArray(parsed)) imagesArray = parsed.filter(Boolean);
        else imagesArray = images.split('\n').map((s) => s.trim()).filter(Boolean);
      } catch (_) {
        imagesArray = images.split('\n').map((s) => s.trim()).filter(Boolean);
      }
    }
  }

  if (req.files && req.files.galleryImages && req.files.galleryImages.length > 0) {
    req.files.galleryImages.forEach((f) => {
      imagesArray.push(`/uploads/${f.filename}`);
    });
  }

  if (!imageUrl && imagesArray.length > 0) {
    imageUrl = imagesArray[0];
  }

  if (imageUrl && !imagesArray.includes(imageUrl)) {
    imagesArray.unshift(imageUrl);
  }

  let specsArray = [];
  if (specifications) {
    if (Array.isArray(specifications)) {
      specsArray = specifications;
    } else if (typeof specifications === 'string') {
      specsArray = specifications.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }

  return {
    _id: _id || id || `design-${Date.now()}`,
    title: String(title || '').trim(),
    category: category || 'bus-exterior',
    description: String(description || '').trim(),
    imageUrl,
    images: imagesArray,
    videoUrl,
    specifications: specsArray,
    clientName: clientName || 'WH Client Fleet',
    featured: featured === true || featured === 'true',
  };
}

// @desc    Create new design
// @route   POST /api/designs
// @access  Private (Admin)
exports.createDesign = async (req, res, next) => {
  try {
    const payload = parseDesignPayload(req);

    if (!payload.title || !payload.description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required',
      });
    }

    if (!payload.imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image or provide an image URL',
      });
    }

    const design = await upsertDesignInSupabase(payload);

    res.status(201).json({
      success: true,
      message: 'Design created successfully',
      data: design,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update design
// @route   PUT /api/designs/:id
// @access  Private (Admin)
exports.updateDesign = async (req, res, next) => {
  try {
    const existing = await fetchDesignByIdFromSupabase(req.params.id).catch(() => null);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Design not found',
      });
    }

    const payload = parseDesignPayload(req);
    const merged = {
      ...existing,
      ...payload,
      _id: req.params.id,
      imageUrl: payload.imageUrl || existing.imageUrl,
      images: payload.images.length > 0 ? payload.images : existing.images,
    };

    const updated = await upsertDesignInSupabase(merged);

    res.status(200).json({
      success: true,
      message: 'Design updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete design
// @route   DELETE /api/designs/:id
// @access  Private (Admin)
exports.deleteDesign = async (req, res, next) => {
  try {
    await deleteDesignInSupabase(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Design deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
