const Rent = require("../models/Rent");

exports.getAdminRents = async (req, res) => {
  try {
    const rents = await Rent.find()
      .populate("userId", "name email")
      .populate("bookId", "title author");

    res.status(200).json(rents);
  } catch (error) {
    console.error("Admin rents error:", error);
    res.status(500).json({ message: "Failed to fetch rent history" });
  }
};
