const express = require("express");
const protect = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/roleMiddleware");

const {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

// Student routes
router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);

// Admin routes
router.get("/", protect, isAdmin, getAllUsers);
router.delete("/:id", protect, isAdmin, deleteUser);

module.exports = router;