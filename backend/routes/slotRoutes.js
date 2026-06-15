const express = require('express');
const router = express.Router();
const { getSlots, seedSlots } = require('../controllers/slotController');

router.get('/', getSlots);
router.post('/seed', seedSlots);

module.exports = router;
