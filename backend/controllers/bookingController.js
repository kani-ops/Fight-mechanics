const asyncHandler = require('../middleware/asyncHandler');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');

// @desc    Create new trial booking
// @route   POST /api/bookings
// @access  Public
const createBooking = asyncHandler(async (req, res) => {
  const { name, phone, slot: slotTime } = req.body;

  if (!name || !phone || !slotTime) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  // Check if slot exists
  const slot = await Slot.findOne({ time: slotTime });
  if (!slot) {
    res.status(404);
    throw new Error('Training slot not found');
  }

  // Check capacity
  if (slot.bookedCount >= slot.capacity) {
    res.status(400);
    throw new Error('This slot is fully booked');
  }

  // Check for duplicate trial booking (same phone and same slot)
  const existingBooking = await Booking.findOne({ phone, slot: slotTime });
  if (existingBooking) {
    res.status(400);
    throw new Error('You have already booked a trial for this slot');
  }

  const booking = await Booking.create({
    name,
    phone,
    slot: slotTime,
  });

  // Update slot booked count
  slot.bookedCount += 1;
  await slot.save();

  res.status(201).json(booking);
});

// @desc    Get all bookings (Admin only)
// @route   GET /api/bookings
// @access  Admin
const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({}).sort({ createdAt: -1 });
  res.json(bookings);
});

module.exports = { createBooking, getBookings };
