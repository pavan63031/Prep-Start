import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import API from "../apis/axios";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);

      API.get(`/interview/user/${storedUser.id}`)
        .then((res) => {
          const arr = Array.isArray(res.data) ? res.data : [];
          setInterviews(arr);
        })
        .catch((err) => console.error("Error fetching interviews:", err));
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0C10] text-white">
      <Navbar />
      <main className="px-8 py-6 mt-16">
        {user ? (
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="bg-[#1F2833] p-6 rounded-2xl shadow-lg border border-[#4D5B7C] flex items-center gap-6">
              <img
                src={user.profilePic}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
              />
              <div>
                <h2 className="text-3xl font-bold text-blue-400">{user.name}</h2>
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>

            <div className="bg-[#1F2833] p-6 rounded-2xl shadow-lg border border-[#4D5B7C]">
              <h3 className="text-2xl font-semibold mb-4 text-blue-300">Companies Applied</h3>
              {interviews.length === 0 ? (
                <p className="text-gray-500 text-center">No interviews applied yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {interviews.map((interview) => (
                    <div
                      key={interview._id}
                      className="p-4 bg-[#0B0C10] border border-[#4D5B7C] rounded-xl shadow-md hover:shadow-blue-500/50 transition cursor-pointer"
                      onClick={() =>
                        navigate(`/challengeSelection/${interview._id}`, { state: interview })
                      }
                    >
                      <h4 className="font-semibold text-lg text-blue-400">{interview.company}</h4>
                      <p className="text-gray-300">{interview.role}</p>
                      <p className="text-gray-500 text-sm">
                        Date: {new Date(interview.date).toLocaleDateString()}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Salary: {interview.salary ? `₹${interview.salary}` : "Not specified"}
                      </p>
                      <span
                        className={`mt-2 inline-block px-3 py-1 text-xs rounded-full font-semibold ${
                          interview.status === "Upcoming"
                            ? "bg-blue-800/30 text-blue-400"
                            : "bg-green-800/30 text-green-400"
                        }`}
                      >
                        {interview.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-20">Loading profile...</p>
        )}
      </main>
    </div>
  );
}
