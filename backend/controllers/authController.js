const User = require("../models/User");
const bcrypt = require("bcryptjs");
exports.registerUser = async (req, res) => {
  try {
    const { name, place, age, email, education, phone, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      place,
      age,
      email,
      education,
      phone,
      password: hashedPassword,
      isAdmin: false,
    });

    res.json({ message: "User registered successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Signup failed" });
  }
};
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ error: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ error: "Invalid email or password" });

    
    res.json({
      message: "Login successful",
      user,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Login failed" });
  }
};
