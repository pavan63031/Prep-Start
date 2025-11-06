import Navbar from "../components/Navbar";
import QuestionList from "../components/QuestionList";
import QuestionPanel from "../components/QuestionPanel";
import TimerPanel from "../components/TimerPanel";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../apis/axios";

export default function TestInterface() {
  const [currentQ, setCurrentQ] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchQuiz() {
      try {
        const res = await API.get(`/questions/${type}`);
        setQuestions(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchQuiz();
  }, [type]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => currentQ < questions.length && setCurrentQ((q) => q + 1);
  const handlePrevious = () => currentQ > 1 && setCurrentQ((q) => q - 1);
  const handleAnswer = (questionNo, selectedOption) =>
    setAnswers((prev) => ({ ...prev, [questionNo]: selectedOption }));

  const handleSubmit = () => {
    let correct = 0, incorrect = 0;
    questions.forEach((q, i) => {
      const selected = answers[i + 1];
      if (selected) selected === q.correct_answer ? correct++ : incorrect++;
    });
    navigate("/testResult", {
      state: {
        total: questions.length,
        correct,
        incorrect,
        attempted: correct + incorrect,
        timeTaken: 30 * 60 - timeLeft,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-white flex flex-col">
      <Navbar />
      <main className="flex flex-1 p-6 space-x-6 max-w-7xl mx-auto w-full">
        <QuestionList
          current={currentQ}
          onSelect={setCurrentQ}
          questions={questions}
          attempted={Object.keys(answers).map(Number)}
          className="bg-[#1F2833] border border-cyan-600 rounded-2xl shadow-[0_0_15px_rgba(0,255,255,0.4)]"
        />
        <QuestionPanel
          question={questions[currentQ - 1]}
          questionNo={currentQ}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onAttempt={handleAnswer}
          className="bg-[#1F2833] border border-purple-600 rounded-2xl shadow-[0_0_15px_rgba(128,0,255,0.4)]"
        />
        <TimerPanel
          timeLeft={timeLeft}
          total={30 * 60}
          onSubmit={handleSubmit}
          attempted={Object.keys(answers).map(Number)}
          totalQuestions={questions.length}
          className="bg-[#1F2833] border border-green-600 rounded-2xl shadow-[0_0_15px_rgba(0,255,128,0.4)]"
        />
      </main>
    </div>
  );
}
