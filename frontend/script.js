// Global variables
const API_URL = "http://localhost:5000/api";
let currentQuestionIndex = 0;
let selectedSubject = null;
let allQuestions = [];
let questionStatuses = {}; // { questionId: 'answered'|'unanswered'|'review' }
let selectedAnswers = {}; // { questionId: optionIndex }
let scoreData = null;

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  loadSubjects();
});

// Load subjects from backend
async function loadSubjects() {
  try {
    const response = await fetch(`${API_URL}/subjects`);
    const subjects = await response.json();

    const subjectListDiv = document.getElementById("subjectList");
    subjectListDiv.innerHTML = "";

    subjects.forEach((subject) => {
      const btn = document.createElement("button");
      btn.className = "subject-btn";
      btn.textContent = subject.name;
      btn.onclick = () => selectSubject(subject.id, subject.name);
      subjectListDiv.appendChild(btn);
    });
  } catch (error) {
    console.error("Error loading subjects:", error);
    alert("Failed to load subjects");
  }
}

// Select a subject
function selectSubject(subjectId, subjectName) {
  selectedSubject = subjectId;

  const subjectBtns = document.querySelectorAll(".subject-btn");
  subjectBtns.forEach((btn) => btn.classList.remove("active"));

  event.target.classList.add("active");

  const selectedInfoDiv = document.querySelector(".selected-info");
  selectedInfoDiv.classList.add("show");
  document.getElementById("selectedSubjectName").textContent =
    `Selected: ${subjectName}`;
}

// Start the quiz
async function startQuiz() {
  if (!selectedSubject) {
    alert("Please select a subject");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/questions/${selectedSubject}`);
    allQuestions = await response.json();

    // Initialize question statuses and answers
    questionStatuses = {};
    selectedAnswers = {};
    allQuestions.forEach((q) => {
      questionStatuses[q.id] = "unanswered";
      selectedAnswers[q.id] = "";
    });

    currentQuestionIndex = 0;

    // Hide subject screen, show quiz screen
    document.getElementById("subjectScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");

    // Load quiz UI
    displayQuestion();
    displayPalette();
  } catch (error) {
    console.error("Error starting quiz:", error);
    alert("Failed to load questions");
  }
}

// Display current question
function displayQuestion() {
  const q = allQuestions[currentQuestionIndex];

  document.getElementById("qNum").textContent = currentQuestionIndex + 1;
  document.getElementById("totalQ").textContent = allQuestions.length;
  document.getElementById("questionText").textContent = q.question;

  // Display options
  q.options.forEach((option, index) => {
    document.getElementById(`optLabel${index}`).textContent = option;
    document.getElementById(`opt${index}`).checked = false;
  });

  // Set previously selected answer if exists
  if (selectedAnswers[q.id] !== "") {
    const selectedIndex = selectedAnswers[q.id];
    document.getElementById(`opt${selectedIndex}`).checked = true;
  }

  // Update palette
  updatePaletteActiveButton();
}

// Select an option
function selectOption(index) {
  document.getElementById(`opt${index}`).checked = true;
}

// Save and move to next question
function saveAndNext() {
  const q = allQuestions[currentQuestionIndex];
  const selectedRadio = document.querySelector('input[name="answer"]:checked');

  if (selectedRadio) {
    const selectedIndex = Array.from(
      document.querySelectorAll('input[name="answer"]'),
    ).indexOf(selectedRadio);
    selectedAnswers[q.id] = selectedIndex;
    questionStatuses[q.id] = "answered";
  }

  moveToNextQuestion();
}

// Mark for review and move to next
function markReviewNext() {
  const q = allQuestions[currentQuestionIndex];
  questionStatuses[q.id] = "review";
  moveToNextQuestion();
}

// Clear the answer
function clearAnswer() {
  const q = allQuestions[currentQuestionIndex];
  document.querySelectorAll('input[name="answer"]').forEach((radio) => {
    radio.checked = false;
  });
  selectedAnswers[q.id] = "";
  questionStatuses[q.id] = "unanswered";
}

// Move to next question
function moveToNextQuestion() {
  if (currentQuestionIndex < allQuestions.length - 1) {
    currentQuestionIndex++;
    displayQuestion();
  } else {
    // Quiz completed
    currentQuestionIndex = allQuestions.length - 1;
  }
}

// Move to previous question from palette
function goToQuestion(index) {
  currentQuestionIndex = index;
  displayQuestion();
}

// Submit quiz
async function submitQuiz() {
  const q = allQuestions[currentQuestionIndex];
  const selectedRadio = document.querySelector('input[name="answer"]:checked');

  if (selectedRadio) {
    const selectedIndex = Array.from(
      document.querySelectorAll('input[name="answer"]'),
    ).indexOf(selectedRadio);
    selectedAnswers[q.id] = selectedIndex;
    questionStatuses[q.id] = "answered";
  }

  try {
    // Prepare answers object with only answered questions
    const answersToSubmit = {};
    Object.keys(selectedAnswers).forEach((qId) => {
      if (selectedAnswers[qId] !== "") {
        answersToSubmit[qId] = selectedAnswers[qId];
      }
    });

    const response = await fetch(`${API_URL}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subject: selectedSubject,
        answers: answersToSubmit,
      }),
    });

    scoreData = await response.json();

    // Show scorecard
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("scorecardScreen").classList.remove("hidden");

    // Display scores
    document.getElementById("totalQCount").textContent =
      scoreData.totalQuestions;
    document.getElementById("correctCount").textContent = scoreData.correct;
    document.getElementById("wrongCount").textContent = scoreData.wrong;
    document.getElementById("percentageValue").textContent =
      scoreData.percentage + "%";
  } catch (error) {
    console.error("Error submitting quiz:", error);
    alert("Failed to submit quiz");
  }
}

// Display question palette
function displayPalette() {
  const palette = document.getElementById("questionPalette");
  palette.innerHTML = "";

  allQuestions.forEach((q, index) => {
    const btn = document.createElement("button");
    btn.className = "palette-btn";
    btn.textContent = index + 1;
    btn.onclick = () => goToQuestion(index);

    // Add status color
    const status = questionStatuses[q.id];
    if (status === "answered") {
      btn.classList.add("answered");
    } else if (status === "review") {
      btn.classList.add("review");
    } else {
      btn.classList.add("unanswered");
    }

    palette.appendChild(btn);
  });

  updatePaletteActiveButton();
}

// Update palette button active state
function updatePaletteActiveButton() {
  const paletteButtons = document.querySelectorAll(".palette-btn");
  paletteButtons.forEach((btn, index) => {
    btn.classList.remove("active");
    if (index === currentQuestionIndex) {
      btn.classList.add("active");
    }
  });
}

// Review answers
function reviewAnswers() {
  document.getElementById("scorecardScreen").classList.add("hidden");
  document.getElementById("reviewScreen").classList.remove("hidden");

  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";

  scoreData.reviewData.forEach((item, index) => {
    const reviewItem = document.createElement("div");
    reviewItem.className = "review-item";

    const resultIcon = item.isCorrect
      ? '<span class="result-icon correct-icon">✓</span>'
      : '<span class="result-icon wrong-icon">✗</span>';

    reviewItem.innerHTML = `
            <div class="review-question">
                Q${item.id}: ${item.question} ${resultIcon}
            </div>
            <div class="review-answers">
                <div class="user-answer">
                    <span class="answer-label">Your Answer:</span>
                    <span class="answer-text">${item.userAnswer}</span>
                </div>
                <div class="correct-answer">
                    <span class="answer-label">Correct Answer:</span>
                    <span class="answer-text">${item.correctAnswer}</span>
                </div>
            </div>
        `;

    reviewList.appendChild(reviewItem);
  });
}

// Back to scorecard
function backToScorecard() {
  document.getElementById("reviewScreen").classList.add("hidden");
  document.getElementById("scorecardScreen").classList.remove("hidden");
}

// Retake quiz
function retakeQuiz() {
  currentQuestionIndex = 0;
  selectedSubject = null;
  allQuestions = [];
  questionStatuses = {};
  selectedAnswers = {};
  scoreData = null;

  document.getElementById("scorecardScreen").classList.add("hidden");
  document.getElementById("subjectScreen").classList.remove("hidden");

  loadSubjects();

  const subjectBtns = document.querySelectorAll(".subject-btn");
  subjectBtns.forEach((btn) => btn.classList.remove("active"));

  document.querySelector(".selected-info").classList.remove("show");
}

// Go to home
function goHome() {
  retakeQuiz();
}

// Exit quiz
function exitQuiz() {
  if (
    confirm(
      "Are you sure you want to exit the quiz? Your progress will be lost.",
    )
  ) {
    goHome();
  }
}
