const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const RentRequest = require("../models/RentRequest");
const Rent = require("../models/Rent");

/* ============================
   USER → SEND RENT REQUEST
=============================== */
router.post("/", async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: "Invalid userId or bookId" });
    }

    // Check if already rented
    const alreadyRented = await Rent.findOne({ userId, bookId, status: "approved" });
    if (alreadyRented) {
      return res.status(400).json({ message: "Book already rented" });
    }

    // Check if pending request exists
    const alreadyRequested = await RentRequest.findOne({
      userId,
      bookId,
      status: "pending",
    });

    if (alreadyRequested) {
      return res.status(400).json({ message: "Request already sent" });
    }

    const request = await RentRequest.create({ userId, bookId });
    res.status(201).json(request);
  } catch (err) {
    console.error("Error sending rent request:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   ADMIN → GET ALL RENT REQUESTS
=============================== */
router.get("/", async (req, res) => {
  try {
    const requests = await RentRequest.find()
      .populate("userId", "name email")
      .populate("bookId", "title author coverImage")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    console.error("Error fetching rent requests:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   ADMIN → APPROVE REQUEST
=============================== */
router.post("/approve/:id", async (req, res) => {
  try {
    const request = await RentRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.status === "approved") return res.status(400).json({ message: "Already approved" });

    // Mark request as approved
    request.status = "approved";
    request.approvedAt = new Date();
    await request.save();

    // Create Rent document
    const existingRent = await Rent.findOne({ userId: request.userId, bookId: request.bookId, status: "approved" });
    if (!existingRent) {
      await Rent.create({
        userId: request.userId,
        bookId: request.bookId,
        status: "approved",
        approvedAt: new Date(),
      });
    }

    res.json({ message: "Rent approved successfully" });
  } catch (err) {
    console.error("Error approving rent request:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   ADMIN → REJECT REQUEST
=============================== */
router.post("/reject/:id", async (req, res) => {
  try {
    const request = await RentRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = "rejected";
    request.rejectedAt = new Date();
    await request.save();

    res.json({ message: "Rent rejected successfully" });
  } catch (err) {
    console.error("Error rejecting rent request:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   USER → GET ALL APPROVED RENTS
=============================== */
router.get("/my-rents/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) return res.status(400).json({ message: "Invalid userId" });

    const rents = await Rent.find({ userId, status: "approved" })
      .populate("bookId", "title author coverImage")
      .sort({ approvedAt: -1 });

    const pendingRequests = await RentRequest.find({ userId, status: "pending" })
      .populate("bookId", "title author coverImage")
      .sort({ createdAt: -1 });

    res.json({ rents, pendingRequests });
  } catch (err) {
    console.error("Error fetching user rents:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   USER → RETURN BOOK
=============================== */
router.post("/return/:rentId", async (req, res) => {
  try {
    const rent = await Rent.findById(req.params.rentId);
    if (!rent) return res.status(404).json({ message: "Rent not found" });
    if (rent.status !== "approved") return res.status(400).json({ message: "Cannot return this book" });

    rent.status = "returned";
    rent.returnedAt = new Date();
    await rent.save();

    res.json({ message: "Book returned successfully" });
  } catch (err) {
    console.error("Error returning book:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
