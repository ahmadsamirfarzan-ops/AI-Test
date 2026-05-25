const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  isbn: String,
  quantity: Number,
  availableCopies: Number
}, { timestamps: true });

module.exports = mongoose.model('Book', schema);
