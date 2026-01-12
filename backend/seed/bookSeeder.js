const mongoose = require("mongoose");
const Book = require("../models/Book");
require("dotenv").config();

const books = require("./bookData"); // We'll store books here

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected, inserting books...");

    await Book.deleteMany();
    await Book.insertMany(books);

    console.log("Books inserted successfully!");
    process.exit();
  })
  .catch(err => console.error(err));
