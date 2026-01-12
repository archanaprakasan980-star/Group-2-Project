const mongoose = require("mongoose");

const rentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "returned"],
      default: "pending",
    },
    rentDate: {
      type: Date,
      default: Date.now,
    },
    approvedAt: {
      type: Date,
      default: null, // will be set when admin approves
    },
    returnedAt: {
      type: Date,
      default: null, // will be set when user returns the book
    },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("Rent", rentSchema);
