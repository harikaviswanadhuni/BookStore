const express = require("express");
const router = express.Router();

const {
  register,
  login,
} = require("../controllers/authController");

const {
  getDashboard,
  getUsers,
} = require("../controllers/adminController");

router.post("/register", register);
router.post("/login", login);
router.get("/users", getUsers);

module.exports = router;