import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "",
  });

  function showNotification(message, type = "success") {
    setNotification({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        message: "",
        type: "",
      });
    }, 2500);
  }

  async function handleLogin(e) {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {

        showNotification(
          data.message || "Invalid login",
          "error"
        );

        setLoading(false);

        return;
      }

      localStorage.setItem(
        "loggedUser",
        JSON.stringify(data.user)
      );

      showNotification(
        "Login successful!",
        "success"
      );

      setTimeout(() => {

        if (data.user.role === "admin") {

          navigate("/admin/dashboard");

        } else {

          navigate("/welcome");

        }

      }, 1500);

    } catch (err) {

      console.error(err);

      showNotification(
        "Server error",
        "error"
      );

    } finally {

      setLoading(false);

    }
  }

  return (

    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
      }}
    >

      {/* Notification */}

      {notification.show && (

        <div
          className={`fixed top-5 right-5 z-50 px-6 py-4 rounded-2xl shadow-2xl text-white

          ${
            notification.type === "success"

              ? "bg-green-600"

              : "bg-red-500"

          }`}
        >

          <div className="flex items-center gap-3">

            <span className="text-2xl">

              {notification.type === "success"

                ? "✅"

                : "⚠️"}

            </span>

            <div>

              <h3 className="font-bold text-lg">

                Readoria

              </h3>

              <p>

                {notification.message}

              </p>

            </div>

          </div>

        </div>

      )}

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* Login Card */}

      <form
        onSubmit={handleLogin}
        autoComplete="off"
        className="
          relative bg-white/90 backdrop-blur-xl
          p-10 rounded-2xl shadow-2xl
          w-full max-w-md
          animate-[fadeSlide_0.8s_ease-out]
        "
      >

        {/* Logo */}

        <div className="flex justify-center mb-6">

          <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 animate-bounce"
          />

        </div>

        <h1 className="text-4xl font-bold text-center text-green-700 mb-8">

          Welcome Back

        </h1>

        {/* Email */}

        <div className="mb-5">

          <label className="block mb-1 text-sm font-semibold text-gray-600">

            Email

          </label>

          <input
            type="email"
            value={email}
            autoComplete="off"
            required
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="
              w-full px-4 py-3 rounded-lg border
              focus:ring-2 focus:ring-green-500
              focus:outline-none transition-all duration-300
            "
          />

        </div>

        {/* Password */}

        <div className="mb-6">

          <label className="block mb-1 text-sm font-semibold text-gray-600">

            Password

          </label>

          <input
            type="password"
            value={password}
            autoComplete="new-password"
            required
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="
              w-full px-4 py-3 rounded-lg border
              focus:ring-2 focus:ring-green-500
              focus:outline-none transition-all duration-300
            "
          />

        </div>

        {/* Login Button */}

        <button
          type="submit"
          disabled={loading}
          className="
            w-full bg-green-600 text-white py-3 rounded-lg font-semibold
            hover:bg-green-700 hover:scale-[1.02]
            active:scale-95
            transition-all duration-300
            disabled:opacity-60
          "
        >

          {loading ? "Logging in..." : "Login"}

        </button>

        {/* Footer */}

        <p className="text-center mt-6 text-sm text-gray-600">

          Don't have an account?

          <Link
            to="/signup"
            className="text-green-600 font-semibold ml-1 hover:underline"
          >

            Sign Up

          </Link>

        </p>

      </form>

      {/* Animation */}

      <style>

        {`
          @keyframes fadeSlide {

            from {

              opacity: 0;

              transform: translateY(40px) scale(0.95);

            }

            to {

              opacity: 1;

              transform: translateY(0) scale(1);

            }

          }
        `}

      </style>

    </div>

  );
}