const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      place,
      age,
      email,
      education,
      phone,
      password,
      terms
    } = req.body;

    // 1. Validation
    if (!email || !password || !name) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // 2. Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create user
    const user = new User({
      name,
      place,
      age,
      email,
      education,
      phone,
      password: hashedPassword,
      terms,
      role: "user",      // ✅ role field
      blocked: false     // ✅ default not blocked
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 🚫 BLOCK CHECK (IMPORTANT)
    if (user.blocked) {
      return res.status(403).json({
        message: "Your account has been blocked by admin"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // remove password before sending
    const { password: pwd, ...userData } = user._doc;

    res.status(200).json({
      message: "Login successful",
      user: userData,
      role: user.role
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
