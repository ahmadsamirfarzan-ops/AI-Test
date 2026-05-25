const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
  status: { type: String, enum: ['borrowed', 'returned'], default: 'borrowed' },
  borrowedAt: { type: Date, default: Date.now },
  returnedAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Borrow', schema);
