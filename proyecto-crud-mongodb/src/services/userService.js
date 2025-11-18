const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

const createUser = async (data) => {
  const user = new User(data);
  return await user.save();
};

const getAllUsers = async () => {
  return await User.find({}, '-password'); // no devolver password
};

const getUserById = async (id) => {
  return await User.findById(id, '-password');
};

const updateUser = async (id, data) => {
  if (data.password) delete data.password; // para evitar rehashear sin usar save
  return await User.findByIdAndUpdate(id, data, { new: true, select: '-password' });
};

const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

// login: valida credenciales y retorna token
const login = async (email, password, jwtSecret) => {
  const user = await User.findOne({ email });
  if (!user) throw { status: 400, message: 'Credenciales inválidas' };

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw { status: 400, message: 'Credenciales inválidas' };

  const payload = { id: user._id, email: user.email, name: user.name };
  const token = jwt.sign(payload, jwtSecret, { expiresIn: '8h' });
  return { token, user: { id: user._id, email: user.email, name: user.name } };
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  login
};
