import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleAdminLogin(e) {
    e.preventDefault();

    // Default admin username & password
    const adminUser = "admin";
    const adminPass = "admin123";

    if (username === adminUser && password === adminPass) {
      localStorage.setItem("adminLogged", true);
      navigate("/admin/dashboard");
    } else {
      alert("Invalid Admin Credentials");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-300">
      <form onSubmit={handleAdminLogin} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-800">Admin Login</h1>

        <label className="block mb-2 font-semibold">Username</label>
        <input
          type="text"
          onChange={(e) => setUsername(e.target.value)}
          required
          className="border p-3 w-full rounded mb-4"
        />

        <label className="block mb-2 font-semibold">Password</label>
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border p-3 w-full rounded mb-6"
        />

        <button className="w-full bg-purple-800 text-white p-3 rounded-lg hover:bg-purple-900">
          Login as Admin
        </button>
      </form>
    </div>
  );
}
