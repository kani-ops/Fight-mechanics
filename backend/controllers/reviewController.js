const asyncHandler = require('../middleware/asyncHandler');
const Review = require('../models/Review');

// @desc    Submit a review
// @route   POST /api/reviews
// @access  Public
const createReview = asyncHandler(async (req, res) => {
  const { name, rating, comment } = req.body;

  if (!name || !rating || !comment) {
    res.status(400);
    throw new Error('Please provide name, rating and comment');
  }

  const review = await Review.create({
    name,
    rating,
    comment,
  });

  res.status(201).json(review);
});

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({}).sort({ createdAt: -1 });
  res.json(reviews);
});

// @desc    Delete a review (Admin)
// @route   DELETE /api/reviews/:id
// @access  Admin
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  await review.deleteOne();
  res.json({ message: 'Review removed' });
});

module.exports = { createReview, getReviews, deleteReview };
