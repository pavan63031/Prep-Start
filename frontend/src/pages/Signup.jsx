import API from "../apis/axios";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    profilePic: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post(
        "/auth/signup",
        formData
      );
      toast.success("Signup successful!");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[#0B0C10]">
      <form
        className="bg-[#1F2833] p-8 rounded-3xl w-96 shadow-[0_0_20px_rgba(0,255,255,0.4)] border border-cyan-600"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold mb-6 text-cyan-400 text-center">
          Signup
        </h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full px-4 py-3 mb-4 rounded-xl bg-[#0B0C10] border border-cyan-500 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none transition"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full px-4 py-3 mb-4 rounded-xl bg-[#0B0C10] border border-cyan-500 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none transition"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full px-4 py-3 mb-6 rounded-xl bg-[#0B0C10] border border-cyan-500 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none transition"
          required
        />
        <button className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-black font-semibold text-lg transition-all shadow-[0_0_15px_rgba(0,255,255,0.5)]">
          Signup
        </button>
      </form>
    </div>
  );
}
