const express = require("express");
const validateUserFunction = require("../middlewares/inputValidator");

const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

router.post("/user", validateUserFunction, createUser);
router.get("/user", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/user/:id", validateUserFunction, updateUser);
router.delete("/user/:id", deleteUser);

module.exports = router;
