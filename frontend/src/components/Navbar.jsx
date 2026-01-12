import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");

  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center shadow-lg">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        Book Rental
      </h1>

      <div className="flex items-center space-x-4">
        {/* Admin sees Rent Requests button */}
        {loggedUser?.role === "admin" && (
          <button
            onClick={() => navigate("/admin/rents/requests")}
            className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
          >
            Rent Requests
          </button>
        )}

        {/* Logout button for everyone */}
        <button
          onClick={logout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
