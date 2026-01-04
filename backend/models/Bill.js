const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  billNo: String,
  date: String,
  partyName: String,
  itemName: String,
  quantity: Number,
  rate: Number,
  cgst: Number,
  sgst: Number
});

module.exports = mongoose.model('Bill', billSchema);
