import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import ChallengeCard from "../components/ChallengeCard";

export default function ChallengeSelection() {
  const location = useLocation();
  const job = location.state || {};

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <Navbar />

      <main className="px-10 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="bg-zinc-800 rounded-2xl p-6 shadow-lg border border-zinc-700 mb-10">
            <h2 className="text-2xl font-semibold text-white mb-2">
              {job.company} - {job.role}
            </h2>
            <p className="text-gray-400 mb-1">
              Interview on {new Date(job.date).toLocaleDateString()}
            </p>
            <p className="text-blue-400">Package: Rs.{job.salary} / year</p>
          </div>

          <h2 className="text-xl font-semibold mb-2">Choose Your Challenge</h2>
          <p className="text-gray-400 mb-10 text-sm">
            Select a round to start your practice session for <span className="text-blue-400">{job.company}</span>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <ChallengeCard
              title="Aptitude Round"
              description="Numerical Analysis | Logical Reasoning | Verbal Ability"
              icon="aptitude"
              route="aptitude"
            />
            <ChallengeCard
              title="Coding Round"
              description="Data Structures | Algorithms | System Design"
              icon="coding"
              route="coding"
            />
            <ChallengeCard
              title="HR & Behavioral"
              description="Behavioral Questions | Situational Scenarios | Resume-based"
              icon="hr"
              route="hr"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
