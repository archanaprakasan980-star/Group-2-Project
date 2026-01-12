import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function AdminRentedBooks() {
  const [rents, setRents] = useState([]);

  useEffect(() => {
    const loadRents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/rent/all");
        const data = await res.json();
        console.log("ADMIN RENTS:", data);
        setRents(data);
      } catch (err) {
        console.error("FETCH ERROR:", err);
      }
    };

    loadRents();
  }, []);

  return (
    <div className="min-h-screen bg-pink-200">
      <Navbar />

      <h1 className="text-3xl font-bold text-center mt-6 text-pink-900">
        Rented Books (Admin)
      </h1>

      <div className="p-6 grid gap-4 max-w-4xl mx-auto">
        {rents.length === 0 ? (
          <p className="text-center text-gray-700">No rented books</p>
        ) : (
          rents.map(rent => (
            <div
              key={rent._id}
              className="bg-white p-4 rounded shadow"
            >
              <p><b>User:</b> {rent.userId?.name}</p>
              <p><b>Email:</b> {rent.userId?.email}</p>
              <p><b>Book:</b> {rent.bookId?.title}</p>
              <p><b>Author:</b> {rent.bookId?.author}</p>
              <p><b>Price:</b> ₹{rent.bookId?.price}</p>
              <p>
                <b>Rented On:</b>{" "}
                {new Date(rent.rentDate).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
