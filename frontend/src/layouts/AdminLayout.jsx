import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Optional: clear auth data
    // localStorage.removeItem("token");
    navigate("/"); // go to home page
  };

  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside className="w-64 bg-purple-800 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-purple-700">
          Admin Panel
        </div>

        <nav className="flex-1 p-4 space-y-2">

          <NavLink
            to="manage-books"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-purple-700 ${
                isActive ? "bg-purple-700" : ""
              }`
            }
          >
            Manage Books
          </NavLink>

          <NavLink
            to="users"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-purple-700 ${
                isActive ? "bg-purple-700" : ""
              }`
            }
          >
            View Users
          </NavLink>

          <NavLink
            to="rents"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-purple-700 ${
                isActive ? "bg-purple-700" : ""
              }`
            }
          >
            Rented Books
          </NavLink>

          {/* LOGOUT BUTTON JUST BELOW RENTED BOOKS */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 rounded bg-red-500 hover:bg-red-600"
          >
            Logout
          </button>

        </nav>
      </aside>

      {/* CONTENT AREA */}
      <main className="flex-1 bg-gray-100 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
