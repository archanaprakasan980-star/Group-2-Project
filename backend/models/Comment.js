const mongoose = require("mongoose");

// Define schema
const commentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    comment: { type: String, required: true },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

// Export model
module.exports = mongoose.model("Comment", commentSchema);
