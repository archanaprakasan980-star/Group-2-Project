import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
      }}
    >
      {/* WHITE ROUNDED BOX */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl px-16 py-14 text-center shadow-2xl">

        {/* MAIN HEADING */}
        <h1
          className="text-7xl md:text-8xl lg:text-9xl font-bold mb-6 text-black"
          style={{
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Readoria
        </h1>

        {/* SUBTITLE */}
        <p className="text-2xl md:text-3xl lg:text-4xl mb-14 text-gray-800 font-light">
          Inkspire Library
        </p>

        {/* BUTTONS */}
        <div className="flex justify-center gap-10">
          <Link
            to="/login"
            className="px-12 py-4 text-xl md:text-2xl rounded-2xl
                       bg-black text-white hover:bg-gray-800
                       transition duration-300 shadow-lg"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-12 py-4 text-xl md:text-2xl rounded-2xl
                       bg-green-600 text-white hover:bg-green-700
                       transition duration-300 shadow-lg"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </div>
  );
}
