const express = require("express");
const router = express.Router();
const questions = require("../questions");

// GET all subjects
router.get("/subjects", (req, res) => {
  const subjectList = [
    { name: "HTML", id: "html" },
    { name: "CSS", id: "css" },
    { name: "JavaScript", id: "javascript" },
    { name: "Python", id: "python" },
  ];

  res.json(subjectList);
});

// GET questions for a specific subject (without answers)
router.get("/questions/:subject", (req, res) => {
  const subject = req.params.subject.toLowerCase();

  if (!questions[subject]) {
    return res.status(404).json({ error: "Subject not found" });
  }

  // Return questions without correct answers
  const questionsWithoutAnswers = questions[subject].map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
  }));

  res.json(questionsWithoutAnswers);
});

// POST submit quiz answers
router.post("/submit", (req, res) => {
  const { subject, answers } = req.body;
  const subjectKey = subject.toLowerCase();

  if (!questions[subjectKey]) {
    return res.status(404).json({ error: "Subject not found" });
  }

  if (!answers || typeof answers !== "object") {
    return res.status(400).json({ error: "Invalid answers format" });
  }

  let correct = 0;
  let wrong = 0;
  const reviewData = [];

  // Check each answer
  questions[subjectKey].forEach((q) => {
    const userAnswerIndex = answers[q.id];
    const correctAnswerIndex = q.correct;

    const isCorrect = userAnswerIndex === correctAnswerIndex;

    if (userAnswerIndex === undefined || userAnswerIndex === "") {
      wrong++;
    } else if (isCorrect) {
      correct++;
    } else {
      wrong++;
    }

    reviewData.push({
      id: q.id,
      question: q.question,
      options: q.options,
      userAnswer:
        userAnswerIndex !== undefined
          ? q.options[userAnswerIndex]
          : "Not answered",
      correctAnswer: q.options[correctAnswerIndex],
      isCorrect: isCorrect && userAnswerIndex !== undefined,
    });
  });

  const totalQuestions = questions[subjectKey].length;
  const percentage = Math.round((correct / totalQuestions) * 100);

  res.json({
    totalQuestions: totalQuestions,
    correct: correct,
    wrong: wrong,
    percentage: percentage,
    reviewData: reviewData,
  });
});

module.exports = router;
