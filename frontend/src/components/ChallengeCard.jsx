import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaBrain, FaCode, FaUserTie } from "react-icons/fa";

export default function ChallengeCard({ title, description, icon, route }) {
  const navigate = useNavigate();

  const iconMap = {
    aptitude: <FaBrain className="text-cyan-400 text-2xl" />,
    coding: <FaCode className="text-pink-500 text-2xl" />,
    hr: <FaUserTie className="text-purple-500 text-2xl" />,
  };

  const handleCreateQuiz = () => {
    toast.custom((t) => (
      <div className="bg-gray-900 text-white px-6 py-4 rounded-xl shadow-[0_0_20px_#00ffff50] border border-gray-700">
        <p className="text-lg font-semibold mb-3">⚡ Are you sure you want to start?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              navigate(`/testInterface?type=${route}`);
            }}
            className="px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:opacity-90 transition"
          >
            Start
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-1 bg-gray-700 rounded-lg hover:opacity-90 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-xs hover:border-cyan-400 hover:shadow-[0_0_20px_#00ffff50] transition-all">
      <div className="flex items-center space-x-3 mb-4">
        {iconMap[icon]}
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      <p className="text-sm text-gray-400 mb-6">{description}</p>
      <div className="flex justify-center">
        <button
          onClick={handleCreateQuiz}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition"
        >
          Create Quiz
        </button>
      </div>
    </div>
  );
}
