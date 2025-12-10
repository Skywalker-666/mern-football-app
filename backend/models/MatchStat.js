const mongoose = require('mongoose');

const MatchStatSchema = new mongoose.Schema({
  player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true, index: true },
  matchDate: { type: Date, required: true, index: true },
  competition: String,
  team: String,
  opponent: String,
  minutes: { type: Number, default: 0 },
  goals: { type: Number, default: 0 },
  assists: { type: Number, default: 0 },
  shots: { type: Number, default: 0 },
  passes: { type: Number, default: 0 },
  rating: Number
}, { timestamps: true });

MatchStatSchema.index({ player: 1, matchDate: 1 });

module.exports = mongoose.model('MatchStat', MatchStatSchema);
