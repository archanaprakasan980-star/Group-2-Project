import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  /* 🔹 LOAD USERS */
  const loadUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Failed to load users", err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* 🔹 BLOCK / UNBLOCK USER */
  const toggleBlock = async (userId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/block/${userId}`,
        { method: "PUT" }
      );

      const data = await res.json();
      alert(data.message);
      loadUsers(); // refresh list
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-pink-700">
        Admin – Users Management
      </h1>

      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-pink-600 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500">
                  No users found
                </td>
              </tr>
            )}

            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b hover:bg-gray-50 text-center"
              >
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4 capitalize">{user.role}</td>

                {/* STATUS */}
                <td className="p-4">
                  {user.blocked ? (
                    <span className="text-red-600 font-semibold">
                      Blocked
                    </span>
                  ) : (
                    <span className="text-green-600 font-semibold">
                      Active
                    </span>
                  )}
                </td>

                {/* ACTION */}
                <td className="p-4">
                  {user.role === "admin" ? (
                    <span className="text-gray-400">Admin</span>
                  ) : (
                    <button
                      onClick={() => toggleBlock(user._id)}
                      className={`px-4 py-2 rounded text-white font-semibold ${
                        user.blocked
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      {user.blocked ? "Unblock" : "Block"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
