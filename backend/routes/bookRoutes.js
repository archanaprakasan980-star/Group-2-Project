const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

/* ================= GET ALL BOOKS ================= */
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= ADD SINGLE BOOK ================= */
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ================= BULK INSERT BOOKS ================= */
router.post("/bulk", async (req, res) => {
  try {
    const books = await Book.insertMany(req.body);
    res.status(201).json({
      message: "Books added successfully",
      count: books.length
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
