const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: Number,
  genre: String,
  isbn: String,
  description: String,
  image: String,
  available: { type: Boolean, default: true },
  price: Number
});

module.exports = mongoose.model("Book", bookSchema);
