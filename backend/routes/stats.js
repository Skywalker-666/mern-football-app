const express = require('express');
const router = express.Router();
const MatchStat = require('../models/MatchStat');
const mongoose = require('mongoose');

// Add a match stat
router.post('/', async (req, res) => {
  try {
    const doc = await MatchStat.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get match stats for a player
router.get('/player/:playerId', async (req, res) => {
  try {
    const { playerId } = req.params;
    const stats = await MatchStat.find({ player: mongoose.Types.ObjectId(playerId) }).sort({ matchDate: 1 });
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lifetime aggregated (by year or month)
router.get('/lifetime/:playerId', async (req, res) => {
  try {
    const { playerId } = req.params;
    const groupBy = req.query.groupBy || 'year';
    const pipeline = [
      { $match: { player: mongoose.Types.ObjectId(playerId) } },
      { $project: {
          year: { $year: "$matchDate" },
          month: { $month: "$matchDate" },
          goals: 1, assists: 1, minutes: 1, rating: 1, matchDate: 1
      }},
      { $group: {
        _id: groupBy === 'month' ? { year: "$year", month: "$month" } : "$year",
        matches: { $sum: 1 },
        goals: { $sum: "$goals" },
        assists: { $sum: "$assists" },
        minutes: { $sum: "$minutes" },
        avgRating: { $avg: "$rating" },
        firstDate: { $min: "$matchDate" },
        lastDate: { $max: "$matchDate" }
      }},
      { $sort: { "_id": 1 } }
    ];
    const result = await MatchStat.aggregate(pipeline);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
