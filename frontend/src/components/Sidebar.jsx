import { Link, useLocation } from "react-router-dom";
import { FiHome, FiBook, FiFileText, FiMenu } from "react-icons/fi";
import { useState, useEffect } from "react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const links = [
    { name: "Dashboard", path: "/", icon: <FiHome /> },
    { name: "Practice", path: "/practice", icon: <FiBook /> },
    { name: "Resume Manager", path: "/resumeManager", icon: <FiFileText /> },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-full bg-gray-900 text-white flex flex-col justify-between transition-all duration-300 z-40 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      <div>
        <div
          className="flex items-center justify-start p-4 cursor-pointer"
          onClick={toggleSidebar}
        >
          <FiMenu size={24} />
        </div>

        <nav className="mt-4 flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={toggleSidebar}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-800 transition-all ${
                location.pathname === link.path ? "bg-gray-800 font-semibold" : ""
              }`}
            >
              <span className="text-xl">{link.icon}</span>
              {isOpen && <span>{link.name}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {user && (
        <div className="p-4 flex items-center gap-3 border-t border-gray-700">
          <img
            src={user.profilePic}
            alt={user.name} 
            className="w-10 h-10 rounded-full object-cover"
          />
          {isOpen && <span className="font-medium text-gray-200">{user.name}</span>}
        </div>
      )}
    </div>
  );
}
