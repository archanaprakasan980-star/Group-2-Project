const mongoose = require("mongoose");

const rentalSchema = new mongoose.Schema({
  userId: String,
  bookId: String,
  rentedAt: { type: Date, default: Date.now },
  returned: { type: Boolean, default: false }
});

module.exports = mongoose.model("Rental", rentalSchema);
