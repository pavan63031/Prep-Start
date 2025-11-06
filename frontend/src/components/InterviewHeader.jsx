export default function InterviewHeader() {
  return (
    <div className="bg-gray-900 rounded-2xl shadow-[0_0_20px_#00ffff50] border border-gray-700 p-6 flex items-center space-x-6">
      <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-gray-800 to-gray-700 shadow-[0_0_10px_#00ffff50]" />
      <div className="flex-1">
        <p className="text-gray-400 text-sm mb-1">Interview on 24 Aug, 2024</p>
        <h2 className="text-2xl font-semibold text-white">Google – SDE 1</h2>
        <p className="text-gray-500 text-sm mt-1">
          Package: <span className="font-medium text-cyan-400">$150,000 / year</span>
        </p>
        <div className="mt-3">
          <button className="bg-cyan-900 text-cyan-400 border border-cyan-600 px-4 py-2 rounded-lg hover:bg-cyan-800 text-sm font-medium transition-shadow shadow-[0_0_10px_#00ffff50] hover:shadow-[0_0_20px_#00ffff80]">
            Complete your Placement Assessment Questionnaire (PAQ) for tailored tips.
          </button>
        </div>
      </div>
    </div>
  );
}
