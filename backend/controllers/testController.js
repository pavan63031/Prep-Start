const hrQuestions = require("../data/hrQuestions.json");
const dsa = require('../data/dsa.json');
const aptitude = require('../data/aptitude.json');

exports.getAptitude =  async (req, res) => {
  try {
     const randomSet = aptitude
      .sort(() => 0.5 - Math.random())
      .slice(0, 25) 
      .map((q, index) => {
        const options = [...q.incorrect_answers, q.correct_answer].sort(
          () => Math.random() - 0.5
        );
        return {
          id: index + 1,
          question: q.question,
          correct_answer: q.correct_answer,
          options,
        };
      });

    res.json(randomSet);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch aptitude quiz." });
  }
};


exports.getCoding = async (req, res) => {
  try {
     const randomSet = dsa
      .sort(() => 0.5 - Math.random())
      .slice(0, 25) 
      .map((q, index) => {
        const options = [...q.incorrect_answers, q.correct_answer].sort(
          () => Math.random() - 0.5
        );
        return {
          id: index + 1,
          question: q.question,
          correct_answer: q.correct_answer,
          options,
        };
      });

    res.json(randomSet);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch coding quiz." });
  }
};


exports.getHr = (req, res) => {
  try {
    const randomSet = hrQuestions
      .sort(() => 0.5 - Math.random())
      .slice(0, 25) 
      .map((q, index) => {
        
        const options = [...q.incorrect_answers, q.correct_answer].sort(
          () => Math.random() - 0.5
        );
        return {
          id: index + 1,
          question: q.question,
          correct_answer: q.correct_answer,
          options,
        };
      });

    res.json(randomSet);
  } catch (err) {
    console.error("HR quiz load error:", err);
    res.status(500).json({ error: "Failed to load HR quiz." });
  }
};