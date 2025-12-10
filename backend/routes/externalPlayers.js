const express = require('express');
const router = express.Router();
const { searchPlayers, getPlayerDetail, getPlayerImage } = require('../services/rapidFootball');

// GET /api/external/search?q=...
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q || req.query.search || '';
    if (!q.trim()) return res.json({ suggestions: [] });
    const s = await searchPlayers(q.trim());
    const normalized = s.map(x => ({
      id: x.id,
      name: x.name,
      teamId: x.teamId,
      teamName: x.teamName,
      isCoach: x.isCoach,
      score: x.score,
      type: x.type
    }));
    res.json({ suggestions: normalized });
  } catch (err) {
    console.error('external search error', err?.message || err);
    res.status(500).json({ error: 'search failed' });
  }
});

// GET /api/external/player/:playerId
router.get('/player/:playerId', async (req, res) => {
  try {
    const playerId = req.params.playerId;
    const detail = await getPlayerDetail(playerId);
    res.json({ detail });
  } catch (err) {
    console.error('external detail error', err?.message || err);
    res.status(500).json({ error: 'player detail failed' });
  }
});

// GET /api/external/player/:playerId/photo
router.get('/player/:playerId/photo', async (req, res) => {
  try {
    const playerId = req.params.playerId;
    const url = await getPlayerImage(playerId);
    res.json({ url });
  } catch (err) {
    console.error('external photo error', err?.message || err);
    res.status(500).json({ error: 'player photo failed' });
  }
});

module.exports = router;
