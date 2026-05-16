# Quiz Application

A full-stack web-based quiz application built with vanilla JavaScript, HTML5, CSS3 on the frontend, and Node.js with Express on the backend.

## Project Overview

This is a complete online quiz assessment platform where users can:

- Select from 4 different subjects (HTML, CSS, JavaScript, Python)
- Take timed quizzes with multiple choice questions
- Track and review their answers
- View their scores and performance metrics

## Features

### 1. Subject Selection

- Clean landing page with 4 subject options
- Visual feedback for selected subject
- Easy navigation to start quiz

### 2. Quiz Interface

- Left side: Question display with multiple choice options
- Right side: Question palette showing all questions
- Color-coded question status (Green = Answered, Orange = Unanswered, Purple = Marked for Review)
- Question counter showing progress

### 3. Quiz Controls

- **Save & Next**: Select an answer and move to next question
- **Mark for Review & Next**: Mark a question for later review
- **Clear Answer**: Remove selected answer from current question
- **Submit Quiz**: Submit all answers for evaluation

### 4. Question Tracking

- Questions maintain their status: answered, unanswered, or marked for review
- Previous answers remain selected when revisiting questions
- Visual palette for quick navigation between questions

### 5. Scorecard

- Display total questions, correct answers, wrong answers
- Show percentage score
- Options to review answers, retake quiz, or return home

### 6. Answer Review

- Complete review of all questions
- Show user's answer vs correct answer
- Visual indicators (✓ for correct, ✗ for wrong)
- Easy navigation back to scorecard

## Folder Structure

```
Quiz App/
│
├── backend/
│   ├── server.js              # Main Express server
│   ├── questions.js           # Question data for all subjects
│   ├── package.json           # Backend dependencies
│   └── routes/
│       └── quizRoutes.js      # API endpoint definitions
│
├── frontend/
│   ├── index.html             # Main HTML file
│   ├── style.css              # Styling and responsive design
│   ├── script.js              # JavaScript logic and API calls
│   └── assets/                # Assets folder (if needed)
│
└── README.md                  # This file
```

## Question Data

- **4 Subjects**: HTML, CSS, JavaScript, Python
- **10 Questions per Subject**: 40 total questions
- **Question Type**: Multiple choice with 4 options each
- **Difficulty Level**: Beginner-friendly technical MCQs

### Included Subjects:

1. **HTML** - 10 beginner questions on HTML basics
2. **CSS** - 10 beginner questions on CSS styling
3. **JavaScript** - 10 beginner questions on JS fundamentals
4. **Python** - 10 beginner questions on Python basics

## Installation

### Prerequisites

- Node.js (v12 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to backend folder**:

   ```bash
   cd "Quiz App\backend"
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the backend server**:

   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`

4. **Open frontend**:
   - Open `frontend/index.html` in a web browser
   - Or serve it using a local server:
   ```bash
   # From the frontend folder
   python -m http.server 8000
   # Then visit: http://localhost:8000
   ```

## Running the Application

### Method 1: Direct Backend Start

1. Navigate to backend: `cd Quiz App/backend`
2. Install dependencies: `npm install`
3. Start server: `npm start`
4. Open `Quiz App/frontend/index.html` in browser

### Method 2: Using Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. Make sure backend is running on port 5000

## API Endpoints

### GET /api/subjects

Returns list of all available subjects.

**Response**:

```json
[
  { "name": "HTML", "id": "html" },
  { "name": "CSS", "id": "css" },
  { "name": "JavaScript", "id": "javascript" },
  { "name": "Python", "id": "python" }
]
```

### GET /api/questions/:subject

Returns all questions for a specific subject (without answers).

**Parameters**:

- `subject` (string): Subject ID (html, css, javascript, python)

**Response**:

```json
[
  {
    "id": 1,
    "question": "What does HTML stand for?",
    "options": [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ]
  }
]
```

### POST /api/submit

Submit quiz answers for grading and evaluation.

**Request Body**:

```json
{
  "subject": "html",
  "answers": {
    "1": 0,
    "2": 1,
    "3": 2
  }
}
```

**Response**:

```json
{
  "totalQuestions": 10,
  "correct": 8,
  "wrong": 2,
  "percentage": 80,
  "reviewData": [
    {
      "id": 1,
      "question": "What does HTML stand for?",
      "options": [...],
      "userAnswer": "Hyper Text Markup Language",
      "correctAnswer": "Hyper Text Markup Language",
      "isCorrect": true
    }
  ]
}
```

## Technology Stack

### Frontend

- **HTML5**: Semantic markup
- **CSS3**: Responsive design with gradients, flexbox, and grid
- **Vanilla JavaScript**: DOM manipulation, fetch API, event handling

### Backend

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **CORS**: Cross-origin resource sharing
- **In-Memory Storage**: JavaScript objects for question data

## Key Design Decisions

1. **In-Memory Storage**: Questions are stored as JavaScript objects for simplicity
2. **Backend Validation**: Correct answers are kept only on backend for security
3. **Vanilla JavaScript**: No frameworks for simplicity and learning purposes
4. **Responsive Design**: Mobile-friendly interface with CSS Grid and Flexbox
5. **Clean Code**: Human-written code with meaningful variable names and simple logic

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## User Flow

1. User selects a subject from the landing page
2. Clicks "Start Quiz" to load questions
3. Navigates through questions using buttons or palette
4. Answers questions or marks them for review
5. Submits the quiz
6. Views scorecard with results
7. Can review all answers with correct solutions
8. Can retake the quiz or go back home

## Future Enhancements

- Database integration for persistent data
- Timer for each question or quiz
- Difficulty levels (Easy, Medium, Hard)
- More subjects and questions
- User authentication and progress tracking
- Detailed analytics and performance graphs
- Export results as PDF
- Question filtering and search
- Mobile app version

## Project Notes

- The entire codebase is written in a beginner-friendly style
- Variable names are descriptive and realistic
- Code is organized logically with clear separation of concerns
- Comments are minimal but meaningful where needed
- No complex design patterns or unnecessary optimizations
- Built like a college student project with practical approach

## License

This project is open source and available under the MIT License.

## Support

For issues or questions about the quiz application, please check:

1. Ensure backend is running on port 5000
2. Check browser console for errors (F12)
3. Verify all files are in correct folders
4. Make sure Node.js and npm are installed

---

Built with ❤️ as a complete full-stack learning project.
