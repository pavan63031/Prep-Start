import Sidebar from "../components/Sidebar"
import InterviewHeader from "../components/InterviewHeader";
import Tabs from "../components/Tabs";

export default function InterviewDetails() {
  return (
    <div className="flex bg-zinc-900 min-h-screen text-white">
      <Sidebar />
      <main className="flex-1 ml-64 p-10 space-y-6">
        <div className="text-sm text-zinc-400">
          All Interviews / <span className="text-white font-medium">Google SDE-1 Interview</span>
        </div>

        <InterviewHeader />

        <div className="flex space-x-3 mt-4">
          <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow hover:opacity-90">
            Start Full Mock
          </button>
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-5 py-2.5 rounded-lg font-medium shadow hover:opacity-90">
            Practice Rounds
          </button>
          <button className="border border-zinc-700 text-zinc-300 px-5 py-2.5 rounded-lg font-medium hover:bg-zinc-800">
            Add Note
          </button>
        </div>

        <Tabs />
      </main>
    </div>
  );
}
