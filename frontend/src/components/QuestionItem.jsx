import React from 'react';

const platformColors = {
  'LeetCode': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  'GFG': 'bg-green-500/20 text-green-400 border border-green-500/30',
  'HackerRank': 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  'default': 'bg-zinc-800 text-zinc-300 border border-zinc-600'
};

export const QuestionItem = ({ question, onToggle }) => {
  const colorClasses = platformColors[question.platform] || platformColors['default'];

  return (
    <div className="flex items-center gap-4 py-4 px-2 border-b border-zinc-800 last:border-b-0 bg-gray-900">
      <input
        type="checkbox"
        id={question.id}
        checked={question.isCompleted}
        onChange={onToggle}
        className="w-5 h-5 bg-zinc-700 border-zinc-600 rounded text-blue-500 focus:ring-2 focus:ring-blue-400 cursor-pointer"
      />
      <label htmlFor={question.id} className="flex-1 text-zinc-200 text-lg cursor-pointer">
        {question.title}
      </label>
      <a
        href={question.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`px-4 py-1 text-xs font-bold rounded-full transition-all ${colorClasses}`}
      >
        {question.platform}
      </a>
    </div>
  );
};
