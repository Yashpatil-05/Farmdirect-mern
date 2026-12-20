const express = require('express');
const Order = require('../models/Order');
const Harvest = require('../models/Harvest');

const router = express.Router();

const seedOrders = [
  {
    restaurantName: 'Hotel avadhut chinese food',
    vegetableName: 'Tomatoes',
    grade: 'Grade A',
    quantityKg: 120,
    ratePerKg: 28,
    cutoffLabel: '6:00 PM',
    status: 'PENDING'
  },
  {
    restaurantName: 'MCM Biryani',
    vegetableName: 'Red Onions',
    grade: 'Grade A',
    quantityKg: 250,
    ratePerKg: 24,
    cutoffLabel: '6:30 PM',
    status: 'PENDING'
  },
  {
    restaurantName: 'Premavati Foods',
    vegetableName: 'Fresh Spinach (Palak)',
    grade: 'Grade A',
    quantityKg: 45,
    ratePerKg: 35,
    cutoffLabel: '5:45 PM',
    status: 'PENDING'
  }
];

router.get('/', async (req, res) => {
  try {
    let orders = await Order.find().sort({ createdAt: -1 });
    if (orders.length === 0) {
      orders = await Order.insertMany(seedOrders);
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { restaurantName, harvestId, quantityKg } = req.body;
    const qty = Number(quantityKg);
    if (!restaurantName || !harvestId || !qty || qty < 1) {
      return res.status(400).json({ message: 'restaurantName, harvestId and valid quantityKg are required' });
    }

    const harvest = await Harvest.findById(harvestId);
    if (!harvest) {
      return res.status(404).json({ message: 'Harvest listing not found' });
    }
    if (qty < harvest.minOrderKg) {
      return res.status(400).json({ message: `Minimum order quantity is ${harvest.minOrderKg} kg` });
    }
    if (qty > harvest.stockKg) {
      return res.status(400).json({ message: `Only ${harvest.stockKg} kg available in stock` });
    }

    harvest.stockKg -= qty;
    if (harvest.stockKg === 0) harvest.status = 'SOLD_OUT';
    await harvest.save();

    const order = await Order.create({
      restaurantName,
      vegetableName: harvest.vegetableName,
      harvestId: harvest._id,
      grade: harvest.grade,
      quantityKg: qty,
      ratePerKg: harvest.ratePerKg,
      cutoffLabel: harvest.cutoffTime,
      status: 'PENDING'
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: 'Could not place order', error: err.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['PENDING', 'ACCEPTED', 'READY_FOR_DISPATCH', 'COMPLETED'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update order status', error: err.message });
  }
});

module.exports = router;
