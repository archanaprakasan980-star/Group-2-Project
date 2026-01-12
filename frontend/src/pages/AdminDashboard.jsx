import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-green-100">
      <div className="flex min-h-screen">

        {/* RIGHT SIDE – FULL BACKGROUND IMAGE */}
        <div
          className="flex-1 hidden md:block bg-cover bg-center"
          style={{
            backgroundImage: "url('https://t4.ftcdn.net/jpg/03/32/82/91/360_F_332829173_V4kiRCM2s24t1h5xs2mamqchsQmFLedg.jpg')",
          }}
        ></div>

      </div>
    </div>
  );
}
