const mongoose = require('mongoose');

const harvestSchema = new mongoose.Schema(
  {
    vegetableName: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Leafy', 'Root', 'Daily Staples'], default: 'Daily Staples' },
    stockKg: { type: Number, required: true, min: 1 },
    minOrderKg: { type: Number, default: 10, min: 1 },
    ratePerKg: { type: Number, required: true, min: 1 },
    grade: { type: String, enum: ['Grade A', 'Grade B'], default: 'Grade A' },
    cutoffTime: { type: String, default: '18:00' },
    hub: { type: String, default: 'Nashik Hub' },
    status: { type: String, enum: ['LIVE', 'SOLD_OUT'], default: 'LIVE' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Harvest', harvestSchema);
