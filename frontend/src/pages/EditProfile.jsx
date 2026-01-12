import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    place: "",
    education: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!loggedUser) {
      navigate("/login");
    } else {
      setForm(loggedUser);
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("loggedUser", JSON.stringify(form));
    alert("Profile updated successfully!");
    navigate("/profile");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200 px-4">
        
        {/* CARD */}
        <div className="w-full max-w-xl bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/40">
          
          {/* BACK */}
          <button
            onClick={() => navigate("/profile")}
            className="text-sm text-pink-700 font-semibold hover:underline mb-4"
          >
            ← Back to Profile
          </button>

          {/* TITLE */}
          <h1 className="text-3xl font-extrabold text-center text-pink-700 mb-6">
            Edit Profile
          </h1>

          {/* INPUTS */}
          <div className="space-y-4">
            {["name", "age", "place", "education", "phone", "email"].map(
              (field) => (
                <input
                  key={field}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  placeholder={field.toUpperCase()}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                />
              )
            )}
          </div>

          {/* SAVE BUTTON */}
          <button
            onClick={handleSave}
            className="w-full mt-6 py-3 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-pink-600 to-purple-600 hover:scale-[1.02] hover:shadow-lg transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}
