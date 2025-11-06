import { useState } from "react";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("Topics Required");
  const tabs = ["Topics Required", "Past Questions", "Candidate Tips"];

  return (
    <div className="mt-6">
      <div className="flex space-x-6 border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-blue-500 text-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Topics Required" && (
        <div className="mt-6 space-y-3">
          {[
            { label: "Data Structures & Algorithms", tag: "Core" },
            { label: "System Design", tag: "Core" },
            { label: "Behavioral Questions", tag: "Important" },
            { label: "Object-Oriented Design", tag: "Core" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-xl p-3 hover:shadow-[0_0_10px_#2563eb50] transition"
            >
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="accent-blue-500 w-4 h-4" />
                <span className="text-gray-200 font-medium">{item.label}</span>
              </label>
              <span className="text-xs font-medium text-blue-400">{item.tag}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
