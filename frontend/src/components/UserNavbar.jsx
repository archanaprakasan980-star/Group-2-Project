import { useNavigate, useLocation } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  const showBack =
    location.pathname === "/booklist" ||
    location.pathname === "/profile";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-6">
          {showBack && (
            <button
              onClick={() => navigate("/welcome")}
              className="text-pink-700 font-bold text-2xl hover:text-pink-500 transition"
            >
              ←🏡
            </button>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-8 text-lg font-semibold">
          <button
            onClick={() => navigate("/booklist")}
            className="text-pink-800 hover:text-pink-600 transition"
          >
            Books
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="text-pink-800 hover:text-pink-600 transition"
          >
            Profile
          </button>

          <button
            onClick={logout}
            className="px-5 py-2 rounded-full bg-red-600 text-white hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}
