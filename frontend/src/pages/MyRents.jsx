import { useEffect, useState } from "react";
import axios from "axios";

export default function MyRents() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");
  const userId = loggedUser?._id;

  const [rents, setRents] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch rents and pending requests
  const fetchRents = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/rent-requests/my-rents/${userId}`);
      setRents(res.data.rents || []);
      setPendingRequests(res.data.pendingRequests || []);
      setMessage("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error fetching rents");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRents();
  }, [userId]);

  // Handle returning a book
  const handleReturn = async (rentId) => {
    try {
      await axios.post(`http://localhost:5000/api/rent-requests/return/${rentId}`);
      alert("Book returned successfully");
      fetchRents(); // Refresh list after return
    } catch (err) {
      alert(err.response?.data?.message || "Error returning book");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (message) return <p>{message}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">My Rented Books</h2>
      {rents.length > 0 ? (
        <ul className="mb-4">
          {rents.map((rent) => (
            <li key={rent._id} className="mb-2 flex justify-between items-center">
              <div>
                <strong>{rent.bookId.title}</strong> by {rent.bookId.author}{" "}
                {rent.status === "returned" && <span className="text-green-600">(Returned)</span>}
              </div>
              {rent.status === "approved" && (
                <button
                  onClick={() => handleReturn(rent._id)}
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                >
                  Return
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>Not Approved</p>
      )}

      <h2 className="text-xl font-bold mb-2">Pending Requests</h2>
      {pendingRequests.length > 0 ? (
        <ul>
          {pendingRequests.map((req) => (
            <li key={req._id} className="mb-1 text-yellow-600">
              <strong>{req.bookId.title}</strong> by {req.bookId.author} – Pending
            </li>
          ))}
        </ul>
      ) : (
        <p>No pending requests.</p>
      )}
    </div>
  );
}
