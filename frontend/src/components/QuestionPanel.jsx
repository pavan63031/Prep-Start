import { useState } from "react";

export default function QuestionPanel({ question, questionNo, onNext, onPrevious, onAttempt }) {
  const [selected, setSelected] = useState(null);

  if (!question) return <p className="text-gray-300">Loading questions...</p>;

  const handleSelect = (option) => {
    setSelected(option);
    onAttempt(questionNo, option);
  };

  return (
    <div className="flex-1 bg-gray-900 border border-gray-700 rounded-xl shadow-lg p-6 text-white">
      <h2 className="text-white font-semibold mb-1">Question {questionNo}</h2>
      <p
        className="text-gray-300 mb-6"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />

      <div className="space-y-3 mb-8">
        {question.options?.map((opt, i) => (
          <label
            key={i}
            className={`block border rounded-lg px-4 py-3 cursor-pointer transition-all ${
              selected === opt
                ? "border-blue-500 bg-blue-700"
                : "border-gray-700 hover:border-blue-500"
            }`}
          >
            <input
              type="radio"
              name={`option-${questionNo}`}
              className="mr-3 accent-blue-500"
              checked={selected === opt}
              onChange={() => handleSelect(opt)}
            />
            <span dangerouslySetInnerHTML={{ __html: opt }} />
          </label>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          className="px-5 py-2 rounded-lg bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90"
        >
          Next
        </button>
      </div>
    </div>
  );
}
