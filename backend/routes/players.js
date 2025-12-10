const express = require('express');
const router = express.Router();
const Player = require('../models/Player');

// Create player
router.post('/', async (req, res) => {
  try {
    const p = await Player.create(req.body);
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List players with optional search
router.get('/', async (req, res) => {
  try {
    const q = req.query.q || '';
    const players = await Player.find({ name: { $regex: q, $options: 'i' } }).limit(50);
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single player
router.get('/:id', async (req, res) => {
  try {
    const p = await Player.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update player
router.put('/:id', async (req, res) => {
  try {
    const p = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete player
router.delete('/:id', async (req, res) => {
  try {
    await Player.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
