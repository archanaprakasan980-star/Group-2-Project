import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    phone: "",
    password: "",
    terms: false,
  });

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

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.terms) {
      showNotification(
        "Please accept Terms & Conditions",
        "error"
      );

      return;
    }

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: form.name,
            place: form.place,
            age: Number(form.age),
            email: form.email,
            education: form.education,
            phone: form.phone,
            password: form.password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        showNotification(
          data.message || "Signup failed",
          "error"
        );

        return;
      }

      showNotification(
  "Signup successful! Please login now.",
  "success"
);

// Give more time to see the notification
setTimeout(() => {
  navigate("/login");
}, 3000);

    } catch (err) {

      console.error(err);

      showNotification(
        "Network / Server error",
        "error"
      );
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/originals/1e/5d/ef/1e5defd3e43a11c185c636f26fa5a04b.jpg')",
      }}
    >

      {/* NOTIFICATION */}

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

      {/* FORM */}

      <form
        className="bg-white/90 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-md"
        onSubmit={handleSubmit}
      >

        <h2 className="text-4xl font-bold mb-6 text-center text-green-700">

          Sign Up

        </h2>

        <input
          name="name"
          placeholder="Name"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="place"
          placeholder="Place"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="education"
          placeholder="Education"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          className="border p-3 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-3 w-full mb-4 rounded"
          onChange={handleChange}
          required
        />

        <label className="flex items-start text-sm mb-4 gap-2">

          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
            className="mt-1"
          />

          <span>

            I agree that if a book is not returned or damaged, a fine of ₹100 will be charged.

          </span>

        </label>

        <button
          className="bg-green-700 text-white w-full py-3 rounded-lg hover:bg-green-600 transition"
        >

          Sign Up

        </button>

        <p className="text-center mt-4 text-sm">

          Already have an account?

          <Link
            to="/login"
            className="text-green-800 font-semibold ml-1"
          >

            Login

          </Link>

        </p>

      </form>

    </div>
  );
}