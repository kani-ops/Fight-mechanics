const express = require('express');
const router = express.Router();

// @desc    Get contact information
// @route   GET /api/contact
router.get('/contact', (req, res) => {
  res.json({
    email: 'info@fightmechanics.com',
    phone: '+91 63695 79589'
  });
});

// @desc    Get dynamic WhatsApp link
// @route   GET /api/whatsapp
router.get('/whatsapp', (req, res) => {
  const phone = '916369579589';
  const text = encodeURIComponent('Hi, I want to book a trial class at Fight Mechanics!');
  res.json({
    link: `https://wa.me/${phone}?text=${text}`
  });
});

module.exports = router;
