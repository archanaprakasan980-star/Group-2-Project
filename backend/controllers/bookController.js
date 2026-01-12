const Book = require("../models/Book");


exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    return res.json(books);
  } catch (error) {
    console.error("Get Books Error:", error);
    return res.status(500).json({ error: "Failed to fetch books" });
  }
};


exports.addBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    return res.json(newBook);
  } catch (error) {
    console.error("Add Book Error:", error);
    return res.status(500).json({ error: "Failed to add book" });
  }
};


exports.updateBook = async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Book not found" });
    }

    return res.json(updated);
  } catch (error) {
    console.error("Update Book Error:", error);
    return res.status(500).json({ error: "Failed to update book" });
  }
};


exports.deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Book not found" });
    }

    return res.json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("Delete Book Error:", error);
    return res.status(500).json({ error: "Failed to delete book" });
  }
};
exports.addManyBooks = async (req, res) => {
  try {
    const books = await Book.insertMany(req.body);
    res.json({ success: true, inserted: books.length });
  } catch (error) {
    res.status(500).json({ error: "Failed to insert many books" });
  }
};

