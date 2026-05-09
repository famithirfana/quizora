function ResultScreen({ score, total, name, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  function getEmoji() {
    if (percentage === 100) return "🏆";
    if (percentage >= 80) return "🎉";
    if (percentage >= 60) return "😊";
    if (percentage >= 40) return "😅";
    return "📚";
  }

  function getMessage() {
    if (percentage === 100) return "Perfect Score! Outstanding!";
    if (percentage >= 80) return "Excellent Work!";
    if (percentage >= 60) return "Good Job, Keep Going!";
    if (percentage >= 40) return "Nice Try, Keep Studying!";
    return "Keep Practicing, You'll Get There!";
  }

  return (
    <div className="app">
      <div className="card">
        <div className="result-screen">

          <div className="result-emoji">{getEmoji()}</div>

          <h2>{getMessage()}</h2>

          <p>Well done, {name}! Here's how you did.</p>

          <div className="score-display">
            <div className="big-score">{score}/{total}</div>
            <div className="score-label">{percentage}% correct</div>
          </div>

          <div className="stats-row">
            <div className="stat-box">
              <div className="stat-num" style={{ color: "#16a34a" }}>
                {score}
              </div>
              <div className="stat-label">Correct</div>
            </div>
            <div className="stat-box">
              <div className="stat-num" style={{ color: "#dc2626" }}>
                {total - score}
              </div>
              <div className="stat-label">Wrong</div>
            </div>
            <div className="stat-box">
              <div className="stat-num" style={{ color: "#7c3aed" }}>
                {percentage}%
              </div>
              <div className="stat-label">Score</div>
            </div>
          </div>

          <button className="btn-primary" onClick={onRestart}>
            Play Again 🔄
          </button>

        </div>
      </div>
    </div>
  );
}

export default ResultScreen;