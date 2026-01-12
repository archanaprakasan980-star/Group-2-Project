const mongoose = require("mongoose");

const rentRequestSchema = new mongoose.Schema(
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
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    approvedAt: {
      type: Date,
      default: null, // set when admin approves
    },
    rejectedAt: {
      type: Date,
      default: null, // set when admin rejects
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("RentRequest", rentRequestSchema);
