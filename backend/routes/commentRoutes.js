// backend/routes/commentRoutes.js
const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");
const User = require("../models/User");

/* ============================
   POST /api/comments
   ============================ */
router.post("/", async (req, res) => {
  const { userId, bookId, comment } = req.body;

  if (!userId || !bookId || !comment) {
    return res.status(400).json({ message: "Missing data" });
  }

  try {
    // Create comment
    const newComment = await Comment.create({
      userId,
      bookId,
      comment,
    });

    // 🔥 Populate user name before sending response
    const populatedComment = await Comment.findById(newComment._id)
      .populate("userId", "name");

    res.status(201).json(populatedComment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   GET /api/comments/:bookId
   ============================ */
router.get("/:bookId", async (req, res) => {
  const { bookId } = req.params;

  try {
    const comments = await Comment.find({ bookId })
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   DELETE /api/comments/:commentId
   ============================ */
router.delete("/:commentId", async (req, res) => {
  const { commentId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ message: "User not authenticated" });
  }

  try {
    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const user = await User.findById(userId);

    // 🔒 Only owner or admin can delete
    const isOwner = comment.userId.toString() === userId;
    const isAdmin = user?.isAdmin;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Comment.findByIdAndDelete(commentId);
    res.json({ message: "Comment deleted", commentId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
