// backend/scripts/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Player = require('../models/Player');
const MatchStat = require('../models/MatchStat');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('connected to db');

  await Player.deleteMany({});
  await MatchStat.deleteMany({});

  const p1 = await Player.create({ name: 'Local Player 1', position: 'Forward' });
  const p2 = await Player.create({ name: 'Local Player 2', position: 'Midfielder' });

  const stats = [];
  for (let y = 2018; y <= 2022; y++) {
    stats.push({ player: p1._id, matchDate: new Date(y, 2, 10), goals: 1, assists: 0, minutes: 90 });
    stats.push({ player: p1._id, matchDate: new Date(y, 5, 12), goals: 2, assists: 1, minutes: 90 });
    stats.push({ player: p2._id, matchDate: new Date(y, 3, 11), goals: 0, assists: 2, minutes: 85 });
  }

  await MatchStat.insertMany(stats);
  console.log('seeded sample data');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
