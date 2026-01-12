import Navbar from "../components/UserNavbar";

export default function Welcome() {
  return (
    <div className="h-screen overflow-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <div
        className="h-[calc(100vh-70px)] w-full bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b')",
        }}
      >
        {/* GLASS CARD */}
        <div
          className="
            bg-white/30 backdrop-blur-lg 
            rounded-3xl px-14 py-12 
            shadow-2xl 
            text-center
            animate-fadeUp
          "
        >
          {/* HEADING */}
          <h1 className="text-6xl md:text-7xl font-bold font-['Playfair_Display'] mb-4 ">
          📚 Welcome to Library{" "}
            <span className="bg-gradient-to- from-purple-700 via-pink-600 to-red-500 bg-clip-text text-transparent">
              Readoria
            </span>
          </h1>

          {/* SUBTITLE */}
          <p className="text-xl md:text-2xl text-gray-800 font-medium">
            Inkspire Library
          </p>
        </div>
      </div>

      {/* ANIMATION STYLE */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeUp {
            animation: fadeUp 1s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
