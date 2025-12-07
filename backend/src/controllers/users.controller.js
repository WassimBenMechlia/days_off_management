const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

const listUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

const createUser = async (req, res) => {
  try {
    const { nom, prenom, mail, password, admin_level } = req.body;
    if (!mail || !password || !nom)
      return res.status(400).json({ message: "Missing required fields" });
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ nom, prenom, mail, password: hashed, admin_level });
    await user.save();
    res.status(201).json(user.toJSON());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "Not found" });
  res.json(user);
};

const updateUser = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    const user = await User.findByIdAndUpdate(req.params.id, data, {
      new: true,
    }).select("-password");
    if (!user) return res.status(404).json({ message: "Not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = { listUsers, createUser, getUser, updateUser, deleteUser };
