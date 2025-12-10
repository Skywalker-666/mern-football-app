const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  dob: Date,
  nationality: String,
  position: String,
  currentClub: String,
  // fields for external API mapping
  externalSource: String,
  externalId: String,
  lastSyncedAt: Date,
  rawData: mongoose.Schema.Types.Mixed
}, { timestamps: true });

// index for quick upsert by external source+id
PlayerSchema.index({ externalSource: 1, externalId: 1 }, { unique: false });

module.exports = mongoose.model('Player', PlayerSchema);
