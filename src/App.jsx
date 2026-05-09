import { useState, useEffect } from "react";
import Login from "./components/Login";
import QuestionCard from "./components/QuestionCard";
import ResultScreen from "./components/ResultScreen";
import SplashScreen from "./components/SplashScreen";
import questions from "./data/questions";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const savedUser = localStorage.getItem("quizUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  function handleLogin(userData) {
    setUser(userData);
  }

  function handleLogout() {
    localStorage.removeItem("quizUser");
    setUser(null);
    setQuizStarted(false);
    setQuizFinished(false);
    setSelectedCategory(null);
    setCurrentIndex(0);
    setScore(0);
  }

  function handleAnswer(isCorrect) {
    if (isCorrect) setScore((prev) => prev + 1);

    const filtered = questions.filter(
      (q) => q.category === selectedCategory
    );

    if (currentIndex + 1 < filtered.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  }

  // ===== SPLASH SCREEN =====
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  // ===== LOGIN =====
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // ===== WELCOME =====
  if (!quizStarted) {
    return (
      <div className="app">
        <div className="card">
          <div className="start-screen">

            <div style={{ fontSize: "52px", marginBottom: "12px" }}>
              🎓
            </div>

            <h1>Welcome, {user.name}! 👋</h1>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "10px 0 24px", lineHeight: "1.6" }}>
              Ready to test your knowledge?
              Choose a category and answer 10 questions
              across Commerce, English, Geography, GK and Computer!
            </p>

            <div className="info-grid">
              <div className="info-box">
                <span>📝</span>
                <p>10 Questions</p>
              </div>
              <div className="info-box">
                <span>⏱️</span>
                <p>30 sec each</p>
              </div>
              <div className="info-box">
                <span>🏆</span>
                <p>Score & Review</p>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={() => setQuizStarted(true)}
            >
              Let's Begin →
            </button>

            <span className="logout-link" onClick={handleLogout}>
              Not you? Click here to logout
            </span>

          </div>
        </div>
      </div>
    );
  }

  // ===== CATEGORY =====
  if (!selectedCategory) {
    return (
      <div className="app">
        <div className="card">
          <div className="category-screen">

            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🎯</div>
            <h2>Choose a Category</h2>
            <p>Pick a topic and test your knowledge!</p>

            <div className="category-grid">
              <button
                className="category-card"
                onClick={() => setSelectedCategory("Commerce")}
              >
                <span className="cat-emoji">📊</span>
                <div className="cat-name">Commerce</div>
                <div className="cat-count">10 questions</div>
              </button>

              <button
                className="category-card"
                onClick={() => setSelectedCategory("General Knowledge")}
              >
                <span className="cat-emoji">🌍</span>
                <div className="cat-name">General Knowledge</div>
                <div className="cat-count">10 questions</div>
              </button>

              <button
                className="category-card"
                onClick={() => setSelectedCategory("English")}
              >
                <span className="cat-emoji">📝</span>
                <div className="cat-name">English</div>
                <div className="cat-count">10 questions</div>
              </button>

              <button
                className="category-card"
                onClick={() => setSelectedCategory("Geography")}
              >
                <span className="cat-emoji">🗺️</span>
                <div className="cat-name">Geography</div>
                <div className="cat-count">10 questions</div>
              </button>

              <button
                className="category-card"
                onClick={() => setSelectedCategory("Computer")}
                style={{ gridColumn: "span 2" }}
              >
                <span className="cat-emoji">💻</span>
                <div className="cat-name">Computer</div>
                <div className="cat-count">10 questions</div>
              </button>
            </div>

            <span className="logout-link" onClick={handleLogout}>
              Not you? Click here to logout
            </span>

          </div>
        </div>
      </div>
    );
  }

  // ===== RESULT =====
  if (quizFinished) {
    return (
      <ResultScreen
        score={score}
        total={questions.filter(q => q.category === selectedCategory).length}
        name={user.name}
        onRestart={() => {
          setSelectedCategory(null);
          setQuizFinished(false);
          setCurrentIndex(0);
          setScore(0);
        }}
      />
    );
  }

  // ===== QUIZ =====
  const filteredQuestions = questions.filter(
    (q) => q.category === selectedCategory
  );

  return (
    <QuestionCard
      question={filteredQuestions[currentIndex]}
      questionNumber={currentIndex + 1}
      total={filteredQuestions.length}
      onAnswer={handleAnswer}
    />
  );
}

export default App;