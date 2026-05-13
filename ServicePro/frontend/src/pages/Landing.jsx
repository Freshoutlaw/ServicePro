import { useNavigate } from "react-router-dom";
import ThemeToggle from "@/components/shared/ThemeToggle";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition">

      {/* NAV */}
      <div className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="font-bold text-lg">ServicePro</h1>

        <div className="flex gap-3 items-center">
          <ThemeToggle />

          <button
            onClick={() => navigate("/login")}
            className="border px-4 py-2 rounded-lg"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="text-center mt-20 px-6">
        <h2 className="text-4xl md:text-5xl font-bold">
          Close More Deals. Get Paid Faster.
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Create quotes, track clients, and accept payments — all in one place.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
          >
            Start Free Trial
          </button>

          <button className="border px-6 py-3 rounded-lg">
            See Demo
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div className="mt-24 max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        {[
          "Create professional quotes",
          "Track client activity",
          "Accept payments via Paystack",
        ].map((f, i) => (
          <div
            key={i}
            className="p-6 border rounded-xl dark:border-gray-700"
          >
            <h3 className="font-semibold">{f}</h3>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-24 text-center pb-20">
        <h3 className="text-2xl font-semibold">
          Ready to grow your business?
        </h3>

        <button
          onClick={() => navigate("/register")}
          className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Landing;