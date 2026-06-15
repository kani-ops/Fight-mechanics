const express = require('express');
const router = express.Router();
const { uploadImage, getGallery, deleteImage } = require('../controllers/galleryController');
const { upload } = require('../config/cloudinary');

router.get('/', getGallery);
router.post('/upload', upload.single('image'), uploadImage);
router.delete('/:id', deleteImage);

module.exports = router;
