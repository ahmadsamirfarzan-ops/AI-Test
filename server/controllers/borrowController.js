const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

exports.borrow = async (req, res) => {
  const book = await Book.findById(req.params.bookId);
  if (!book || book.availableCopies < 1) return res.status(400).json({ message: 'No copies available' });
  book.availableCopies -= 1;
  await book.save();
  const record = await Borrow.create({ user: req.user.id, book: book._id, status: 'borrowed' });
  res.status(201).json(record);
};

exports.returnBook = async (req, res) => {
  const borrow = await Borrow.findOne({ user: req.user.id, book: req.params.bookId, status: 'borrowed' }).sort({ createdAt: -1 });
  if (!borrow) return res.status(404).json({ message: 'Borrow record not found' });
  borrow.status = 'returned';
  borrow.returnedAt = new Date();
  await borrow.save();
  const book = await Book.findById(req.params.bookId);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }
  res.json(borrow);
};

exports.getBorrowed = async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
  const data = await Borrow.find(filter).populate('book').populate('user', 'name email').sort({ createdAt: -1 });
  res.json(data);
};
