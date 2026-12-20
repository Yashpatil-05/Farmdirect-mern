const express = require('express');
const Harvest = require('../models/Harvest');
const requireAuth = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.grade) filter.grade = req.query.grade;
    if (req.query.category) filter.category = req.query.category;
    const harvests = await Harvest.find(filter).sort({ createdAt: -1 });
    res.json(harvests);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch harvests', error: err.message });
  }
});

router.post('/', requireAuth, requireRole('farmer'), async (req, res) => {
  try {
    const { vegetableName, category, stockKg, minOrderKg, ratePerKg, grade, cutoffTime, hub } = req.body;
    if (!vegetableName || !stockKg || !ratePerKg) {
      return res.status(400).json({ message: 'vegetableName, stockKg and ratePerKg are required' });
    }
    const created = await Harvest.create({
      vegetableName,
      category: category || 'Daily Staples',
      stockKg: Number(stockKg),
      minOrderKg: Number(minOrderKg || 10),
      ratePerKg: Number(ratePerKg),
      grade: grade || 'Grade A',
      cutoffTime: cutoffTime || '18:00',
      hub: hub || 'Nashik Hub'
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: 'Invalid harvest data', error: err.message });
  }
});

router.delete('/:id', requireAuth, requireRole('farmer'), async (req, res) => {
  try {
    const deleted = await Harvest.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Harvest not found' });
    }
    res.json({ message: 'Harvest deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid harvest id', error: err.message });
  }
});

module.exports = router;