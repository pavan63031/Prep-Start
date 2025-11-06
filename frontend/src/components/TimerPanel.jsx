export default function TimerPanel({ timeLeft, total, onSubmit, attempted, totalQuestions }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((total - timeLeft) / total) * 100;

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 w-64 shadow-md">
      <h3 className="font-semibold text-gray-300 mb-3">Time Remaining</h3>
      <div className="flex justify-center space-x-2 text-gray-100 text-xl font-semibold mb-3">
        <span>{String(Math.floor(minutes / 60)).padStart(2, "0")}</span>:
        <span>{String(minutes % 60).padStart(2, "0")}</span>:
        <span>{String(seconds).padStart(2, "0")}</span>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-2 mb-4">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-400 mb-6 text-center">
        Attempted {attempted.length} / {totalQuestions}
      </p>

      <div className="flex flex-col space-y-3">
        <button
          onClick={onSubmit}
          className="bg-gradient-to-r from-purple-700 to-pink-600 text-white px-4 py-2 rounded-lg hover:opacity-90"
        >
          Submit Test
        </button>
      </div>
    </div>
  );
}
