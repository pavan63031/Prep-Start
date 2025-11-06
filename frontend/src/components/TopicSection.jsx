import React, { useState } from 'react';
import { QuestionItem } from './QuestionItem';

const ArrowIcon = ({ isOpen }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

export const TopicSection = ({ topic, onToggleQuestion }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const completedCount = topic.questions.filter(q => q.isCompleted).length;
  const totalCount = topic.questions.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div
        className="flex justify-between items-center p-6 cursor-pointer hover:bg-zinc-800/50 transition-all"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1 pr-6">
          <h3 className="text-xl font-semibold text-zinc-100 mb-3">{topic.topic}</h3>
          <div className="w-full bg-zinc-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-zinc-400">
            {completedCount} / {totalCount} Completed
          </span>
          <ArrowIcon isOpen={isExpanded} />
        </div>
      </div>
      {isExpanded && (
        <div className="px-6 pb-4 border-t border-zinc-800">
          {topic.questions.map((question, qIndex) => (
            <QuestionItem
              key={question.id}
              question={question}
              onToggle={() => onToggleQuestion(qIndex)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
