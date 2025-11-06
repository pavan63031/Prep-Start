import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-black via-zinc-900 to-zinc-950 text-white">
      <h1 className="text-5xl font-bold mb-4 text-blue-400">Welcome to MyApp</h1>
      <p className="mb-8 text-center max-w-md text-zinc-300">
        Manage your tasks, practice skills, and maintain your resume efficiently.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/signup")}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 rounded-lg font-semibold"
        >
          Register
        </button>
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:opacity-90 rounded-lg font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
}
