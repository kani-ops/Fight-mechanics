const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  time: {
    type: String,
    required: [true, 'Please add a slot time'],
    unique: true,
  },
  capacity: {
    type: Number,
    required: [true, 'Please add slot capacity'],
    default: 10,
  },
  bookedCount: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model('Slot', slotSchema);
