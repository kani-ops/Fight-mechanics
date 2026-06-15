const asyncHandler = require('../middleware/asyncHandler');
const Gallery = require('../models/Gallery');
const { cloudinary } = require('../config/cloudinary');

// @desc    Upload image to gallery
// @route   POST /api/gallery/upload
// @access  Admin
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  const image = await Gallery.create({
    imageUrl: req.file.path,
    publicId: req.file.filename,
  });

  res.status(201).json(image);
});

// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
const getGallery = asyncHandler(async (req, res) => {
  const currentGallery = await Gallery.find({}).sort({ createdAt: -1 });
  res.json(currentGallery);
});

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Admin
const deleteImage = asyncHandler(async (req, res) => {
  const image = await Gallery.findById(req.params.id);

  if (!image) {
    res.status(404);
    throw new Error('Image not found');
  }

  // Delete from Cloudinary
  await cloudinary.uploader.destroy(image.publicId);
  
  // Delete from DB
  await image.deleteOne();
  
  res.json({ message: 'Image removed' });
});

module.exports = { uploadImage, getGallery, deleteImage };
