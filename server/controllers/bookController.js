const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
  const { q = '', page = 1, limit = 10 } = req.query;
  const search = { $or: [{ title: new RegExp(q, 'i') }, { author: new RegExp(q, 'i') }, { category: new RegExp(q, 'i') }] };
  const items = await Book.find(search).skip((page - 1) * limit).limit(Number(limit));
  const total = await Book.countDocuments(search);
  res.json({ items, total, page: Number(page) });
};
exports.createBook = async (req, res) => res.status(201).json(await Book.create(req.body));
exports.updateBook = async (req, res) => res.json(await Book.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.deleteBook = async (req, res) => { await Book.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
