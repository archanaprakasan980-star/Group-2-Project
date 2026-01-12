import { useEffect, useState } from "react";

export default function RentedBooks() {
  const [rented, setRented] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("rentedBooks") || "[]");
    setRented(data);
  }, []);

  return (
    <div className="min-h-screen bg-purple-300 p-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-purple-700">
        Rented Books
      </h1>

      {rented.length === 0 ? (
        <p className="text-center text-gray-700 text-lg mt-10 font-semibold">
          You have not rented any books yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rented.map((book) => (
            <div
              key={book.id}
              className="bg-white shadow-lg rounded-xl p-5 hover:shadow-2xl transition"
            >
              {/* IMAGE */}
              <img
                src={book.image}
                alt={book.title}
                className="w-45 h-56 object-cover rounded-lg mb-4"
              />

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-800">{book.title}</h2>

              {/* Author */}
              <p className="text-gray-600">by {book.author}</p>

              {/* Description */}
              <p className="text-sm text-gray-700 mt-2 line-clamp-3">
                {book.description}
              </p>

              {/* PRICE */}
              <p className="text-lg font-semibold text-green-700 mt-3">
                ₹{book.price} / day
              </p>

              {/* Rented date */}
              <p className="text-sm font-semibold text-purple-700 mt-2">
                Rented on:{" "}
                {new Date(book.rentedDate).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Back Button */}
      <div className="text-center mt-10">
        <a
          href="/booklist"
          className="px-6 py-2 bg-purple-700 text-white rounded-lg font-semibold hover:bg-purple-900"
        >
          Back to Book List
        </a>
      </div>
    </div>
  );
}
