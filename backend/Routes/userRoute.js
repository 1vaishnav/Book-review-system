const express = require("express");
const { registreUser, loginUser } = require("../controllers/userController");

const router = express.Router();

// POST /api/user/register
router.post("/register", registreUser);
router.post("/login",loginUser);
module.exports = router;
