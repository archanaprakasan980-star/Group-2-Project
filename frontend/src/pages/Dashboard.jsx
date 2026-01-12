import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-pink-200">
      
      {/* NAVIGATION BAR */}
      <nav className="bg-pink-400 text-white flex justify-between items-center px-10 py-4">
        <h2 className="text-xl font-bold">Library App</h2>

        <div className="space-x-8 text-lg font-semibold">
          <button onClick={() => navigate("/booklist")} className="hover:text-yellow-300">
            Books
          </button>

          <button onClick={() => navigate("/profile")} className="hover:text-yellow-300">
            Profile
          </button>

          <button onClick={handleLogout} className="hover:text-red-300">
            Logout
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT BOX */}
      <div className="flex justify-center items-center mt-20">
        <div className="bg-white w-3/4 h-96 shadow-xl rounded-xl flex justify-center items-center">
          <h1 className="text-5xl font-bold text-pink-400">
            WELCOME TO LIBRARY
          </h1>
        </div>
      </div>
    </div>
  );
}
