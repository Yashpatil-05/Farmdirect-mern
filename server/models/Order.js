const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    restaurantName: { type: String, required: true, trim: true },
    vegetableName: { type: String, required: true, trim: true },
    harvestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Harvest' },
    grade: { type: String, enum: ['Grade A', 'Grade B'], default: 'Grade A' },
    quantityKg: { type: Number, required: true, min: 1 },
    ratePerKg: { type: Number, required: true, min: 1 },
    cutoffLabel: { type: String, default: '6:00 PM' },
    status: {
      type: String,
      enum: ['PENDING', 'ACCEPTED', 'READY_FOR_DISPATCH', 'COMPLETED'],
      default: 'PENDING'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
