import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminRentRequests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/rent-requests");
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (id, action) => {
    try {
      setActionLoading(id);
      const res = await fetch(
        `http://localhost:5000/api/rent-requests/${action}/${id}`,
        { method: "POST" }
      );
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Action failed");
        return;
      }

      setRequests((prev) =>
        prev.map((req) =>
          req._id === id
            ? { ...req, status: action === "approve" ? "approved" : "rejected" }
            : req
        )
      );
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <div className="p-4">Loading requests...</div>;

  return (
    <div>
      <Navbar />

      {/* HEADER WITH BACK BUTTON */}
      <div className="flex items-center justify-between p-4 max-w-6xl mx-auto mb-6">
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700"
        >
          ← Back
        </button>
        <h1 className="text-4xl font-extrabold text-orange-500 text-center flex-grow">
          Rent Requests
        </h1>
      </div>

      {/* TABLE */}
      <div className="p-4 max-w-6xl mx-auto">
        {requests.length === 0 ? (
          <p className="text-center text-gray-600">No requests found.</p>
        ) : (
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-yellow-400">
                <th className="border p-2">User</th>
                <th className="border p-2">Book</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req._id} className="text-center">
                  <td className="border p-2">{req.userId?.name || "Unknown User"}</td>
                  <td className="border p-2">{req.bookId?.title || "Unknown Book"}</td>
                  <td className="border p-2 capitalize">{req.status}</td>
                  <td className="border p-2">
                    {req.status === "pending" ? (
                      <>
                        <button
                          onClick={() => handleAction(req._id, "approve")}
                          disabled={actionLoading === req._id}
                          className="bg-green-400 text-black px-2 py-1 mr-2 rounded disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(req._id, "reject")}
                          disabled={actionLoading === req._id}
                          className="bg-red-500 text-black px-2 py-1 rounded disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span>—</span>
                    )}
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
