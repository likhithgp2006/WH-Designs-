const Design = require('../models/Design');
const fs = require('fs');
const path = require('path');

// @desc    Get all designs (supports ?category= and pagination or all)
// @route   GET /api/designs
// @access  Public
exports.getDesigns = async (req, res, next) => {
  try {
    const { category, search, limit, page, featured } = req.query;

    const query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { clientName: { $regex: search, $options: 'i' } },
      ];
    }

    let queryBuilder = Design.find(query).sort({ createdAt: -1 });

    if (limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 6;
      const skip = (pageNum - 1) * limitNum;
      queryBuilder = queryBuilder.skip(skip).limit(limitNum);
    }

    let designs = [];
    let total = 0;
    try {
      designs = await queryBuilder;
      total = await Design.countDocuments(query);
    } catch (dbErr) {
      console.warn('[Designs DB Warning]:', dbErr.message);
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
    const design = await Design.findById(req.params.id);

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

// @desc    Create new design
// @route   POST /api/designs
// @access  Private (Admin)
exports.createDesign = async (req, res, next) => {
  try {
    const { title, category, description, specifications, clientName, featured, images, videoUrl: inputVideoUrl } = req.body;

    let imageUrl = req.body.imageUrl;
    let videoUrl = inputVideoUrl || '';

    // Handle uploaded files (single primary image, gallery images, video)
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

    // Process multiple image URLs if provided
    let imagesArray = [];
    if (images) {
      if (Array.isArray(images)) {
        imagesArray = images.filter(Boolean);
      } else if (typeof images === 'string') {
        imagesArray = images.split('\n').map((s) => s.trim()).filter(Boolean);
      }
    }

    // Merge any uploaded gallery files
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

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image or provide an image URL',
      });
    }

    let specsArray = [];
    if (specifications) {
      if (Array.isArray(specifications)) {
        specsArray = specifications;
      } else if (typeof specifications === 'string') {
        specsArray = specifications.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }

    const design = await Design.create({
      title,
      category,
      description,
      imageUrl,
      images: imagesArray,
      videoUrl,
      specifications: specsArray,
      clientName: clientName || 'Premium Client',
      featured: featured === true || featured === 'true',
    });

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
    let design = await Design.findById(req.params.id);

    if (!design) {
      return res.status(404).json({
        success: false,
        message: 'Design not found',
      });
    }

    const updateData = { ...req.body };

    if (req.files) {
      if (req.files.image && req.files.image[0]) {
        updateData.imageUrl = `/uploads/${req.files.image[0].filename}`;
      }
      if (req.files.video && req.files.video[0]) {
        updateData.videoUrl = `/uploads/${req.files.video[0].filename}`;
      }
    } else if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    let existingImages = design.images || [];
    if (updateData.images) {
      if (typeof updateData.images === 'string') {
        existingImages = updateData.images.split('\n').map((s) => s.trim()).filter(Boolean);
      } else if (Array.isArray(updateData.images)) {
        existingImages = updateData.images.filter(Boolean);
      }
    }

    if (req.files && req.files.galleryImages && req.files.galleryImages.length > 0) {
      req.files.galleryImages.forEach((f) => {
        existingImages.push(`/uploads/${f.filename}`);
      });
    }

    if (updateData.imageUrl && !existingImages.includes(updateData.imageUrl)) {
      existingImages.unshift(updateData.imageUrl);
    }
    updateData.images = existingImages;

    if (updateData.specifications && typeof updateData.specifications === 'string') {
      updateData.specifications = updateData.specifications
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (updateData.featured !== undefined) {
      updateData.featured = updateData.featured === true || updateData.featured === 'true';
    }

    design = await Design.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Design updated successfully',
      data: design,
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
    const design = await Design.findById(req.params.id);

    if (!design) {
      return res.status(404).json({
        success: false,
        message: 'Design not found',
      });
    }

    // If local file, attempt to clean up
    if (design.imageUrl && design.imageUrl.startsWith('/uploads/')) {
      const filename = path.basename(design.imageUrl);
      const filePath = path.join(__dirname, '../../uploads', filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (unlinkErr) {
          console.warn('[Design Controller] Could not delete image file:', unlinkErr.message);
        }
      }
    }

    await Design.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Design deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
