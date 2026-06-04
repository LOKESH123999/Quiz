import { useState } from "react";
import "./App.css";

const quizQuestions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    id: 2,
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correctAnswer: "CSS",
  },
  {
    id: 3,
    question: "Which hook is used for state management in React?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    correctAnswer: "useState",
  },
  {
    id: 4,
    question: "Which command is used to run a Vite React app?",
    options: ["npm start", "npm run dev", "node app.js", "react run"],
    correctAnswer: "npm run dev",
  },
];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  function startQuiz() {
    setQuizStarted(true);
  }

  function handleOptionClick(option) {
    if (isAnswered) return;

    setSelectedOption(option);
    setIsAnswered(true);

    if (option === currentQuestion.correctAnswer) {
      setScore(score + 1);
      setShowConfetti(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 1500);
    }
  }

  function handleNextQuestion() {
    if (currentQuestionIndex === quizQuestions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowConfetti(false);
    }
  }

  function restartQuiz() {
    setQuizStarted(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
    setShowConfetti(false);
  }

  function getOptionClass(option) {
    if (!isAnswered) {
      return "option";
    }

    if (option === currentQuestion.correctAnswer) {
      return "option correct";
    }

    if (option === selectedOption && option !== currentQuestion.correctAnswer) {
      return "option wrong";
    }

    return "option disabled";
  }

  if (!quizStarted) {
    return (
      <div className="app">
        <div className="quiz-box">
          <h1>Quiz App</h1>
          <p>Click below to start answering questions.</p>

          <button className="main-btn" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="app">
        <div className="quiz-box">
          <h1>Quiz Results</h1>

          <h2>
            Final Score: {score} / {quizQuestions.length}
          </h2>

          <p>Total Questions: {quizQuestions.length}</p>
          <p>Correct Answers: {score}</p>
          <p>Incorrect Answers: {quizQuestions.length - score}</p>

          <button className="main-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {showConfetti && (
        <div className="confetti">
          <span>🎉</span>
          <span>🎊</span>
          <span>✨</span>
          <span>🎉</span>
          <span>🎊</span>
        </div>
      )}

      <div className="quiz-box">
        <h2>
          Question {currentQuestionIndex + 1} of {quizQuestions.length}
        </h2>

        <h3>{currentQuestion.question}</h3>

        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={getOptionClass(option)}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className="feedback">
            {selectedOption === currentQuestion.correctAnswer ? (
              <p className="correct-text">Correct Answer! 🎉</p>
            ) : (
              <p className="wrong-text">
                Wrong Answer! Correct answer is:{" "}
                <b>{currentQuestion.correctAnswer}</b>
              </p>
            )}

            <button className="next-btn" onClick={handleNextQuestion}>
              {currentQuestionIndex === quizQuestions.length - 1
                ? "Show Results"
                : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;