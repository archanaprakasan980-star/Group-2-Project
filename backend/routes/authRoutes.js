const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.get("/test", (req, res) => {
  res.send("AUTH ROUTE WORKING");
});

console.log("✅ authRoutes loaded");

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    console.log("REGISTER API HIT");
    console.log(req.body);

    const { email, password } = req.body;

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = new User({
      ...req.body,
      password: hashedPassword,
      role: "user",        // ✅ ensure role
      blocked: false       // ✅ default not blocked
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    console.log("LOGIN API HIT");
    console.log(req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 🚫 BLOCK CHECK (🔥 MAIN CHANGE)
    if (user.blocked) {
      return res.status(403).json({
        message: "Your account has been blocked by admin"
      });
    }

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

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
