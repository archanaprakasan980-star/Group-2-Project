import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import UserNavbar from "./components/UserNavbar";
import AdminLayout from "./layouts/AdminLayout";

// User pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BookList from "./pages/BookList";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyRents from "./pages/MyRents";
import EditProfile from "./pages/EditProfile";
import Welcome from "./pages/Welcome";
import BookDetails from "./pages/BookDetails";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import ManageBooks from "./pages/ManageBooks";
import AddBook from "./pages/AddBook";
import AdminUsers from "./pages/AdminUsers";
import ViewUsers from "./pages/ViewUsers";
import AdminRents from "./pages/AdminRents";
import AdminRentedBooks from "./pages/AdminRentedBooks";
import AdminRentRequests from "./pages/AdminRentRequests";

function Layout() {
  const location = useLocation();

  // Hide navbar on landing, auth pages, and admin pages
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <UserNavbar />}

      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/booklist" element={<BookList />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/my-rents" element={<MyRents />} />

        {/* Admin Routes with persistent sidebar */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage-books" element={<ManageBooks />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="users/view" element={<ViewUsers />} />
          <Route path="rents" element={<AdminRents />} />
          <Route path="rents/approved" element={<AdminRentedBooks />} />
          <Route path="rents/requests" element={<AdminRentRequests />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
