import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import InterviewCard from "../components/InterviewCard";
import { useNavigate } from "react-router-dom";
import API from "../apis/axios";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || !user.id) return;

  API.get(`/interview/user/${user.id}`)
    .then((res) => {
      const arr = Array.isArray(res.data) ? res.data : [];
      setJobs(arr);
      setFilteredJobs(arr);
    })
    .catch((err) => console.error("Error fetching jobs:", err));
}, []);

  const handleSearch = (query) => {
    if (!query) {
      setFilteredJobs(jobs);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = jobs.filter(
        (job) =>
          job.role.toLowerCase().includes(lowerQuery) ||
          job.company.toLowerCase().includes(lowerQuery)
      );
      setFilteredJobs(filtered);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0C10] text-white">
      <Navbar onSearch={handleSearch} />

      <main className="flex-1 px-8 py-6 overflow-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Jobs Found"
            value={filteredJobs.length}
            link="View All"
            className="bg-[#1F2833] border border-cyan-600 shadow-[0_0_20px_rgba(0,255,255,0.4)]"
          />
          <StatCard
            title="Latest Job"
            value={filteredJobs[0]?.role || "N/A"}
            link="View"
            className="bg-[#1F2833] border border-purple-600 shadow-[0_0_20px_rgba(128,0,255,0.4)]"
          />
          <StatCard
            title="Companies"
            value={new Set(filteredJobs.map((j) => j.company)).size}
            link="Explore"
            className="bg-[#1F2833] border border-green-600 shadow-[0_0_20px_rgba(0,255,128,0.4)]"
          />
        </div>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-cyan-400">Latest Job Openings</h2>
            <button
              onClick={() => navigate("/addInterview")}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg hover:opacity-90 transition"
            >
              + Add Interview
            </button>
          </div>

          {filteredJobs.length === 0 ? (
            <p className="text-gray-400">No jobs found</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredJobs.map((job) => (
                <div
                  key={job._id}
                  onClick={() => navigate(`/challengeSelection/${job._id}`, { state: job })}
                  className="cursor-pointer hover:scale-[1.02] transition-transform"
                >
                  <InterviewCard
                    role={job.role}
                    company={job.company}
                    date={new Date(job.date).toLocaleDateString()}
                    salary={job.salary}
                    tags={job.tags}
                    className="bg-[#1F2833] border border-indigo-600 shadow-[0_0_15px_rgba(128,0,255,0.4)]"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
