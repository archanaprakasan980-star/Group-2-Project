const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Rent = require("../models/Rent");

/* =====================================================
   USER → SEND RENT REQUEST
===================================================== */
router.post("/request", async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(bookId)
    ) {
      return res.status(400).json({ message: "Invalid user or book ID" });
    }

    const existing = await Rent.findOne({
      userId,
      bookId,
      status: { $in: ["pending", "approved"] }
    });

    if (existing) {
      return res.status(400).json({
        message: "Rent request already exists"
      });
    }

    const rent = await Rent.create({
      userId,
      bookId,
      status: "pending"
    });

    res.status(201).json({
      message: "Rent request sent",
      rent
    });
  } catch (err) {
    console.error("REQUEST RENT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   USER → GET HIS RENT HISTORY
===================================================== */
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const rents = await Rent.find({ userId })
      .populate("bookId", "title author image")
      .sort({ createdAt: -1 });

    res.json(rents);
  } catch (err) {
    console.error("GET USER RENTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ADMIN → GET ALL RENT REQUESTS
===================================================== */
router.get("/admin/all", async (req, res) => {
  try {
    const rents = await Rent.find()
      .populate("userId", "name email")
      .populate("bookId", "title author image")
      .sort({ createdAt: -1 });

    res.json(rents);
  } catch (err) {
    console.error("ADMIN GET RENTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ADMIN → APPROVE RENT REQUEST
===================================================== */
router.post("/admin/approve/:rentId", async (req, res) => {
  try {
    const { rentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(rentId)) {
      return res.status(400).json({ message: "Invalid rent ID" });
    }

    const rent = await Rent.findById(rentId);
    if (!rent) {
      return res.status(404).json({ message: "Rent request not found" });
    }

    rent.status = "approved";
    rent.approvedAt = new Date();
    await rent.save();

    res.json({ message: "Rent approved" });
  } catch (err) {
    console.error("APPROVE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ADMIN → REJECT RENT REQUEST
===================================================== */
router.post("/admin/reject/:rentId", async (req, res) => {
  try {
    const rent = await Rent.findById(rentId);
    if (!rent) {
      return res.status(404).json({ message: "Rent request not found" });
    }

    rent.status = "rejected";
    await rent.save();

    res.json({ message: "Rent rejected" });
  } catch (err) {
    console.error("REJECT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   USER → RETURN BOOK
===================================================== */
router.post("/return/:bookId", async (req, res) => {
  try {
    const { userId } = req.body;
    const { bookId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(bookId)
    ) {
      return res.status(400).json({ message: "Invalid user or book ID" });
    }

    const rent = await Rent.findOne({
      userId,
      bookId,
      status: "approved"
    });

    if (!rent) {
      return res.status(404).json({
        message: "No approved rent found"
      });
    }

    rent.status = "returned";
    rent.returnedAt = new Date();
    await rent.save();

    res.json({ message: "Book returned successfully" });
  } catch (err) {
    console.error("RETURN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
