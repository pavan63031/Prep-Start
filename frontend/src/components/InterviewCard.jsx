export default function InterviewCard({ role, company, date, salary, tags }) {
  return (
    <div className="bg-gray-900 rounded-2xl p-5 shadow-[0_0_15px_#00ffff50] hover:shadow-[0_0_25px_#00ffff80] transition-all border border-gray-700">
      <h3 className="font-semibold text-lg text-white mb-1">{role}</h3>
      <p className="text-gray-400 text-sm mb-1">{company}</p>
      <p className="text-gray-500 text-sm mb-3">
        {date} — 💰 {salary || "N/A"}
      </p>
      {tags?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-cyan-900 text-cyan-400 text-xs px-3 py-1 rounded-full border border-cyan-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
