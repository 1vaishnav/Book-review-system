const validator = require("validator");
const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const JWT = require("jsonwebtoken");

// ----------------- Register User -----------------
const registreUser = async (req, res) => {
  try {
    console.log("Register request body:", req.body);
    const { name, email, password } = req.body;

    // 1️⃣ Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User with this email already exists" });
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 5️⃣ Generate JWT token
    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // 6️⃣ Send response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Signup error:", error);

    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }

    // Duplicate key error
    if (error.code === 11000) {
      console.log("Duplicate key error:", error);
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    // Generic server error
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
};
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    // 2️⃣ Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // 3️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // 4️⃣ Generate JWT token
    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // 5️⃣ Send response
    res.json({
      success: true,
      message: "User logged in successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("loginUser error:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
};
module.exports = { registreUser,loginUser };
