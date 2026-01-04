const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');

// Create bill
router.post('/', async (req, res) => {
  const bill = new Bill(req.body);
  await bill.save();
  res.status(201).send(bill);
});

// Get all bills
router.get('/', async (req, res) => {
  const bills = await Bill.find();
  res.send(bills);
});

// Edit bill (not shown in frontend yet)
router.put('/:id', async (req, res) => {
  const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.send(bill);
});

module.exports = router;
