import React from "react";
import { useLocation } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const TestResult = () => {
  const { state } = useLocation();
  const { total = 0, correct = 0, incorrect = 0, attempted = 0, timeTaken = 0 } = state || {};

  const totalMarks = total * 4;
  const score = correct * 4 - incorrect; // +4 for correct, -1 for wrong (example)
  const percentile = Math.round((correct / total) * 100);
  const time =
    Math.floor(timeTaken / 60)
      .toString()
      .padStart(2, "0") +
    ":" +
    (timeTaken % 60).toString().padStart(2, "0");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-neutral-900 rounded-2xl shadow-2xl p-10 space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Test Results</h1>
          <p className="text-gray-400 mt-2">Here’s a detailed breakdown of your performance.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-around items-center mt-6 space-y-10 md:space-y-0">
          <div className="flex flex-col items-center">
            <h2 className="text-gray-400 text-sm">OVERALL SCORE</h2>
            <h1 className="text-6xl font-bold mt-2">
              {score}
              <span className="text-gray-600 text-3xl"> / {totalMarks}</span>
            </h1>
            <p className="text-blue-400 mt-2 font-medium">Attempted {attempted} / {total}</p>
          </div>

          <div className="w-40 h-40">
            <CircularProgressbar
              value={percentile}
              text={`${percentile}%`}
              styles={buildStyles({
                textColor: "#fff",
                pathColor: "#0ea5e9",
                trailColor: "#1f2937",
              })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-10">
          <div className="bg-neutral-800 rounded-xl py-6">
            <p className="text-gray-400">Correct Answers</p>
            <h2 className="text-3xl font-bold text-green-400 mt-2">{correct}</h2>
          </div>

          <div className="bg-neutral-800 rounded-xl py-6">
            <p className="text-gray-400">Incorrect Answers</p>
            <h2 className="text-3xl font-bold text-red-400 mt-2">{incorrect}</h2>
          </div>

          <div className="bg-neutral-800 rounded-xl py-6">
            <p className="text-gray-400">Time Taken</p>
            <h2 className="text-3xl font-bold text-blue-400 mt-2">{time}</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestResult;

