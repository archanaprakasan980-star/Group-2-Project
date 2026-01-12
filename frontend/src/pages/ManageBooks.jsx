import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { books as originalBooks } from "../data/books";

export default function ManageBooks() {
  const navigate = useNavigate();
  const [bookData, setBookData] = useState([]);
  const [userRents, setUserRents] = useState([]);

  useEffect(() => {
    // Load books from localStorage or fallback to originalBooks
    const savedBooks = JSON.parse(localStorage.getItem("adminBooks"));
    if (savedBooks && savedBooks.length) setBookData(savedBooks);
    else setBookData(originalBooks);

    // Load user rented books
    const savedRents = JSON.parse(localStorage.getItem("userRents")) || [];
    setUserRents(savedRents);
  }, []);

  // Save updated books to state and localStorage
  function saveBooks(updated) {
    setBookData(updated);
    localStorage.setItem("adminBooks", JSON.stringify(updated));
  }

  // Update book fields dynamically
  function updateBookField(id, field, value) {
    const updated = bookData.map((b) =>
      b.id === id ? { ...b, [field]: field === "price" ? Number(value) : value } : b
    );
    saveBooks(updated);
  }

  // Toggle availability
  function toggleAvailability(id) {
    const updated = bookData.map((b) =>
      b.id === id ? { ...b, available: !b.available } : b
    );
    saveBooks(updated);
  }

  // Delete book
  function deleteBook(id) {
    const updated = bookData.filter((b) => b.id !== id);
    saveBooks(updated);
  }

  // Check if a book is rented
  const isRented = (bookId) => userRents.some((b) => b.id === bookId);

  return (
    <div className="p-6 min-h-screen bg-purple-100">
      {/* PAGE TITLE */}
      <h1
        className="text-5xl md:text-6xl font-extrabold text-center mb-10
                   bg-gradient-to-r from-purple-600 to-pink-500
                   bg-clip-text text-transparent drop-shadow-lg"
      >
        Manage Books
      </h1>

      {/* BACK + ADD BUTTONS */}
      <div className="flex justify-between mb-6">
        {/* BACK BUTTON - LEFT */}
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700"
        >
          ← Back
        </button>

        {/* ADD BOOK BUTTON - RIGHT */}
        <button
          onClick={() => navigate("/admin/add-book")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700"
        >
          + Add New Book
        </button>
      </div>

      {/* BOOK GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {bookData.map((book) => (
          <div
            key={book.id}
            className="bg-white shadow-xl rounded-xl overflow-hidden relative flex flex-col"
          >
            {/* Rented Badge */}
            {isRented(book.id) && (
              <span className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                Rented
              </span>
            )}

            {/* BOOK IMAGE */}
            <img
              src={book.image}
              alt={book.title}
              className="w-full aspect-[2/3] object-cover"
            />

            {/* CONTENT */}
            <div className="p-5 flex flex-col flex-grow">
              {/* Editable Title */}
              <label className="font-semibold">Title</label>
              <input
                type="text"
                value={book.title}
                onChange={(e) => updateBookField(book.id, "title", e.target.value)}
                className="w-full p-2 border rounded mb-2"
              />

              {/* Editable Author */}
              <label className="font-semibold mt-2">Author</label>
              <input
                type="text"
                value={book.author}
                onChange={(e) => updateBookField(book.id, "author", e.target.value)}
                className="w-full p-2 border rounded mb-2"
              />

              {/* Editable Genre */}
              <label className="font-semibold mt-2">Genre</label>
              <input
                type="text"
                value={book.genre}
                onChange={(e) => updateBookField(book.id, "genre", e.target.value)}
                className="w-full p-2 border rounded mb-2"
              />

              {/* Editable Price */}
              <label className="block mt-2 font-semibold">Price (₹)</label>
              <input
                type="number"
                value={book.price}
                onChange={(e) => updateBookField(book.id, "price", e.target.value)}
                className="w-full p-2 border rounded"
              />

              {/* Availability */}
              <button
                className={`w-full mt-4 p-2 rounded text-white ${
                  book.available ? "bg-green-600" : "bg-gray-500"
                }`}
                onClick={() => toggleAvailability(book.id)}
              >
                {book.available ? "Available" : "Unavailable"}
              </button>

              {/* Delete */}
              <button
                onClick={() => deleteBook(book.id)}
                className="w-full mt-2 bg-red-600 p-2 text-white rounded"
              >
                Delete Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
