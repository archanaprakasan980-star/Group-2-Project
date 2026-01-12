import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const navigate = useNavigate();

  const [newBook, setNewBook] = useState({
    id: Date.now(),
    title: "",
    author: "",
    genre: "",
    price: "",
    available: true,
    description: "",
    image: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!newBook.title || !newBook.author || !newBook.price || !newBook.image) {
      return alert("Please fill all required fields!");
    }

    const books = JSON.parse(localStorage.getItem("adminBooks") || "[]");
    books.push(newBook);
    localStorage.setItem("adminBooks", JSON.stringify(books));

    alert("Book Added Successfully!");
    navigate("/admin/manage-books");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-purple-200 flex justify-center items-start py-16">
      <div className="w-full max-w-lg">
        {/* HEADER with Back Button */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-800 shadow-md transition duration-300 mr-4 flex items-center gap-1"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-extrabold text-purple-900">Add New Book</h1>
        </div>

        {/* FORM CARD */}
        <form
          className="bg-white p-10 rounded-2xl shadow-2xl border border-purple-200"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Title"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            />

            <input
              type="text"
              placeholder="Author"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            />

            <input
              type="text"
              placeholder="Genre"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
            />

            <input
              type="number"
              placeholder="Price"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
            />

            <input
              type="text"
              placeholder="Image URL"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, image: e.target.value })}
            />

            <textarea
              placeholder="Description"
              className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-purple-600 text-white p-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-purple-700 transition duration-300"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
}
