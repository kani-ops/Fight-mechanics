const asyncHandler = require('../middleware/asyncHandler');
const Slot = require('../models/Slot');

// @desc    Get all available slots
// @route   GET /api/slots
// @access  Public
const getSlots = asyncHandler(async (req, res) => {
  const slots = await Slot.find({});
  res.json(slots);
});

// @desc    Seed initial slots (utility for development)
// @route   POST /api/slots/seed
// @access  Private
const seedSlots = asyncHandler(async (req, res) => {
  const initialSlots = [
    { time: '06:00 AM - 07:30 AM', capacity: 10 },
    { time: '08:00 AM - 09:30 AM', capacity: 10 },
    { time: '10:00 AM - 11:30 AM', capacity: 10 },
    { time: '04:30 PM - 06:00 PM', capacity: 10 },
    { time: '06:30 PM - 08:00 PM', capacity: 10 },
    { time: '08:30 PM - 10:00 PM', capacity: 10 },
  ];

  await Slot.deleteMany();
  const createdSlots = await Slot.insertMany(initialSlots);
  res.status(201).json(createdSlots);
});

module.exports = { getSlots, seedSlots };
