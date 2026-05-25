const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getUsers = async (_req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.createUser = async (req, res) => {
  const { name, email, password, role = 'student' } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash, role });
  res.status(201).json({ id: user._id });
};
