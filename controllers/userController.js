const User = require("../models/User");

// Student: View own profile
const getMyProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

// Student: Update own profile
const updateMyProfile = async (req, res) => {
  const { name } = req.body;

  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    { name },
    { new: true }
  ).select("-password");

  res.json(updatedUser);
};

// Admin: View all users
const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// Admin: Delete any user
const deleteUser = async (req, res) => {
  const userId = req.params.id;
  await User.findByIdAndDelete(userId);
  res.json({ message: "User deleted successfully" });
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  deleteUser,
};