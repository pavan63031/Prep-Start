import { FiSearch, FiMenu } from "react-icons/fi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ toggleSidebar, user, onLogout }) {
  const navigate = useNavigate();
  
  if (!user) return null;
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <div className="flex items-center justify-between bg-gray-900 text-white px-4 py-3 fixed w-full top-0 z-50 shadow-lg">
      <div className="flex items-center gap-3">
        <div onClick={toggleSidebar} className="cursor-pointer">
          <FiMenu size={24} />
        </div>
        <div className="text-2xl font-bold tracking-wide select-none">Prep Start</div>
      </div>

      <div className="flex-1 mx-4 hidden sm:flex max-w-xs">
        <div className="relative w-full">
          <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-1.5 rounded-full bg-gray-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="focus:outline-none">
          <img
            src={user.profilePic || "https://i.pravatar.cc/40"}
            alt={user.name || "Profile"}
            className="w-10 h-10 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-blue-500 transition"
          />
        </button>
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-red-700 hover:bg-red-800 rounded transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
