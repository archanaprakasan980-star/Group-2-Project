import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminRents() {
  const navigate = useNavigate();
  const [rents, setRents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/rents")
      .then(res => res.json())
      .then(data => {
        console.log("ADMIN RENTS:", data); // debug
        setRents(data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-orange-100">
      <Navbar />

      {/* HEADER WITH BACK BUTTON */}
      <div className="flex items-center justify-between max-w-6xl mx-auto mt-10 mb-6 px-4">
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700"
        >
          ← Back
        </button>
        <h1 className="text-4xl font-bold text-orange-900 text-center flex-grow">
          Rented Books (Admin)
        </h1>
      </div>

      {/* RENTED BOOKS TABLE */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6">
        {rents.length === 0 ? (
          <p className="text-center text-gray-600">No rent history found</p>
        ) : (
          <table className="w-full border-collapse">
            <thead className="bg-orange-300">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Book</th>
                <th className="p-3">Author</th>
                <th className="p-3">Rent Date</th>
              </tr>
            </thead>

            <tbody>
              {rents.map(r => (
                <tr key={r._id} className="border-b text-center">
                  <td className="p-3">{r.userId?.name}</td>
                  <td className="p-3">{r.userId?.email}</td>
                  <td className="p-3">{r.bookId?.title}</td>
                  <td className="p-3">{r.bookId?.author}</td>
                  <td className="p-3">
                    {new Date(r.rentDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
