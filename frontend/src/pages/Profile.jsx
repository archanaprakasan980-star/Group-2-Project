import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [photo, setPhoto] = useState("");
  const [rentCount, setRentCount] = useState(0);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    const savedPhoto = localStorage.getItem("profilePhoto");

    if (!loggedUser) {
      navigate("/login");
    } else {
      setUser(loggedUser);
      if (savedPhoto) setPhoto(savedPhoto);

      fetch(`http://localhost:5000/api/rents/user/${loggedUser._id}`)
        .then(res => res.json())
        .then(data => setRentCount(data.length))
        .catch(() => setRentCount(0));
    }
  }, [navigate]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("profilePhoto", reader.result);
      setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400 flex justify-center items-center p-6">
      
      <div className="bg-white/80 backdrop-blur-xl shadow-[0_20px_60px_rgba(236,72,153,0.45)] 
                      rounded-3xl p-10 w-full max-w-2xl border border-pink-300">

        {/* PROFILE HEADER */}
        <div className="flex flex-col items-center mb-10 relative">
          <label className="cursor-pointer group relative">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />

            {photo ? (
              <img
                src={photo}
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover 
                           border-[5px] border-pink-400 shadow-lg 
                           group-hover:scale-105 transition"
              />
            ) : (
              <div className="w-36 h-36 bg-gradient-to-br from-pink-400 to-pink-600 
                              rounded-full flex items-center justify-center 
                              text-white text-6xl font-bold shadow-lg">
                {user.name[0].toUpperCase()}
              </div>
            )}

            <span className="absolute bottom-2 right-2 bg-pink-600 text-white 
                             text-xs px-3 py-1 rounded-full shadow-md">
              Edit
            </span>
          </label>

          <h1 className="text-4xl font-extrabold mt-5 text-pink-700 tracking-wide">
            {user.name}
          </h1>

          <p className="text-gray-600 mt-1">{user.email}</p>

          {/* RENT COUNT BADGE */}
          <div className="mt-4 flex items-center gap-2 bg-pink-100 
                          px-6 py-2 rounded-full shadow-sm">
            <span className="text-pink-700 font-bold text-lg">📚</span>
            <span className="text-pink-800 font-semibold">
              Books Rented: {rentCount}
            </span>
          </div>
        </div>

        {/* DETAILS */}
        <div className="space-y-5 text-lg">
          <Info label="Name" value={user.name} />
          <Info label="Age" value={user.age} />
          <Info label="Place" value={user.place} />
          <Info label="Education" value={user.education} />
          <Info label="Phone" value={user.phone} />
        </div>

        {/* BUTTONS */}
        <div className="mt-12 flex justify-center gap-6">
          <button
            onClick={() => navigate("/edit-profile")}
            className="px-7 py-3 bg-gradient-to-r from-pink-600 to-pink-700 
                       hover:scale-105 transition text-white rounded-xl 
                       font-semibold shadow-lg"
          >
            ✏️ Edit Profile
          </button>

          <button
            onClick={() => navigate("/welcome")}
            className="px-7 py-3 bg-gradient-to-r from-pink-500 to-pink-600 
                       hover:scale-105 transition text-white rounded-xl 
                       font-semibold shadow-lg"
          >
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="bg-pink-50 border border-pink-200 p-4 rounded-xl 
                    flex justify-between items-center shadow-sm">
      <span className="text-pink-800 font-semibold">{label}</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  );
}
