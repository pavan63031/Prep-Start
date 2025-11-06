export default function QuestionList({ current, onSelect, questions, attempted }) {
  const totalQuestions = questions.length;
  const attemptedCount = attempted.length;
  const remaining = totalQuestions - attemptedCount;

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 w-60 shadow-lg text-white">
      <h3 className="font-semibold text-gray-200 mb-3">Questions</h3>

      <div className="grid grid-cols-5 gap-2 mb-4">
        {questions.map((_, index) => {
          const num = index + 1;
          const isCurrent = num === current;
          const isAttempted = attempted.includes(num);

          let btnClass = "bg-gray-800 hover:bg-blue-800 text-gray-300";
          if (isCurrent) btnClass = "bg-blue-600 text-white";
          else if (isAttempted) btnClass = "bg-green-500 text-white";

          return (
            <button
              key={num}
              onClick={() => onSelect(num)}
              className={`w-10 h-10 rounded-md text-sm font-medium transition-all ${btnClass}`}
            >
              {num}
            </button>
          );
        })}
      </div>

      <div className="text-xs text-gray-400 space-y-1 mt-2">
        <p>
          <span className="inline-block w-3 h-3 bg-blue-600 rounded-sm mr-2"></span>
          Current
        </p>
        <p>
          <span className="inline-block w-3 h-3 bg-green-500 rounded-sm mr-2"></span>
          Attempted
        </p>
        <p>
          <span className="inline-block w-3 h-3 bg-gray-800 rounded-sm mr-2"></span>
          Not Answered
        </p>
      </div>

      <div className="mt-4 border-t border-gray-700 pt-3 text-sm text-gray-200 space-y-1">
        <p><strong>Total Questions:</strong> {totalQuestions}</p>
        <p><strong>Attempted:</strong> {attemptedCount}</p>
        <p><strong>Remaining:</strong> {remaining}</p>
      </div>
    </div>
  );
}
