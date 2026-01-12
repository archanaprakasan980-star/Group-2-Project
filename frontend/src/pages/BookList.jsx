import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function BookList() {
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");

  const [books, setBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState("all");

  const [rents, setRents] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [ratings, setRatings] = useState({});

  /* ================= LOAD BOOKS ================= */
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(setBooks)
      .catch(console.error);
  }, []);

  /* ================= LOAD USER RENTS + REQUESTS ================= */
  useEffect(() => {
    if (!loggedUser) return;

    fetch(`http://localhost:5000/api/rent-requests/my-rents/${loggedUser._id}`)
      .then(res => res.json())
      .then(data => {
        setRents(data.rents || []);
        setPendingRequests(data.pendingRequests || []);
      })
      .catch(() => {
        setRents([]);
        setPendingRequests([]);
      });
  }, [loggedUser]);

  /* ================= LIKE ================= */
  const toggleLike = (bookId) => {
    const updated = likedBooks.includes(bookId)
      ? likedBooks.filter(id => id !== bookId)
      : [...likedBooks, bookId];

    setLikedBooks(updated);
    localStorage.setItem("likedBooks", JSON.stringify(updated));
  };

  /* ================= REQUEST RENT ================= */
  const requestRent = async (bookId) => {
    if (!loggedUser) return alert("Please login first");

    const res = await fetch("http://localhost:5000/api/rent-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: loggedUser._id, bookId }),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message);

    alert("Rent request sent");
    setPendingRequests(prev => [...prev, data]);
  };

  /* ================= RETURN BOOK ================= */
  const returnBook = async (rentId) => {
    const res = await fetch(
      `http://localhost:5000/api/rent-requests/return/${rentId}`,
      { method: "POST" }
    );

    const data = await res.json();
    if (!res.ok) return alert(data.message);

    alert("Book Returned Successfully");
    setRents(prev => prev.filter(r => r._id !== rentId));
  };

  /* ================= RATING ================= */
  const rateBook = async (bookId, ratingValue) => {
    if (!loggedUser) return alert("Please login first");

    setRatings(prev => ({ ...prev, [bookId]: ratingValue }));

    try {
      await fetch(`http://localhost:5000/api/books/rate/${bookId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: loggedUser._id, rating: ratingValue }),
      });
    } catch {
      alert("Error saving rating");
    }
  };

  /* ================= FILTER ================= */
  const filteredBooks = books.filter(book => {
    const text = search.toLowerCase();
    const matches =
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text);

    if (showFilter === "liked") return matches && likedBooks.includes(book._id);
    if (showFilter === "rented")
      return matches && rents.some(r => r.bookId._id === book._id);

    return matches;
  });

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* TITLE */}
      <h1 className="text-6xl font-extrabold text-center text-cyan-950">
        Book List
      </h1>

      {/* SEARCH */}
      <div className="flex justify-center mt-6">
        <input
          className="w-full max-w-lg p-3 rounded-lg shadow bg-cyan-50"
          placeholder="🔍 Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FILTERS */}
      <div className="flex justify-center gap-4 mt-6">
        {["all", "liked", "rented"].map(f => (
          <button
            key={f}
            onClick={() => setShowFilter(f)}
            className={`px-4 py-2 rounded-lg ${
              showFilter === f
                ? "bg-emerald-600 text-white"
                : "bg-emerald-300"
            }`}
          >
            {f === "all"
              ? "Show All 📚"
              : f === "liked"
              ? "Wishlist ❤️"
              : "Rented 📦"}
          </button>
        ))}
      </div>

      {/* BOOK GRID */}
      <div className="grid grid-cols-5 md:grid-cols-3 xl:grid-cols-5 gap-8 p-10">
        {filteredBooks.map(book => {
          const rent = rents.find(r => r.bookId._id === book._id);
          const pending = pendingRequests.find(p => p.bookId._id === book._id);
          const userRating = ratings[book._id] || 0;

          return (
            <div
              key={book._id}
              className="bg-lime-100 rounded-xl p-5 shadow relative"
            >
              <button
                onClick={() => toggleLike(book._id)}
                className="absolute top-3 right-3 text-3xl"
              >
                {likedBooks.includes(book._id) ? "❤️" : "🤍"}
              </button>

              <img
                onClick={() => navigate(`/book/${book._id}`)}
                src={
                  book.image
                    ? `http://localhost:5000${book.image}`
                    : "https://via.placeholder.com/300x450"
                }
                className="w-full aspect-[2/3] object-cover rounded-lg cursor-pointer"
                alt={book.title}
              />

              <h2 className="text-xl font-bold mt-2">{book.title}</h2>
              <p>By {book.author}</p>

              {rent ? (
                <button
                  onClick={() => returnBook(rent._id)}
                  className="w-full mt-4 bg-gray-500 text-white p-2 rounded"
                >
                  Rented – Return
                </button>
              ) : pending ? (
                <button
                  className="w-full mt-4 bg-gray-700 text-white p-2 rounded"
                  disabled
                >
                  Requested 📌
                </button>
              ) : (
                <button
                  onClick={() => requestRent(book._id)}
                  className="w-full mt-4 bg-blue-700 text-white p-2 rounded"
                >
                  Request Rent
                </button>
              )}

              {/* RATING */}
              <div className="mt-4 flex gap-1 justify-center">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => rateBook(book._id, star)}
                    className={`text-2xl ${
                      star <= userRating
                        ? "text-yellow-400"
                        : "text-gray-400"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
