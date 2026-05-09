import { useState } from "react";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";

function QuestionCard({ question, questionNumber, total, onAnswer }) {
  const [selected, setSelected] = useState(null);

  function handleOption(option) {
    if (selected !== null) return;
    setSelected(option);
    setTimeout(() => {
      onAnswer(option === question.answer);
      setSelected(null);
    }, 1000);
  }

  function handleTimeUp() {
    if (selected !== null) return;
    setSelected("timeout");
    setTimeout(() => {
      onAnswer(false);
      setSelected(null);
    }, 800);
  }

  function getOptionClass(option) {
    if (selected === null) return "option";
    if (option === question.answer) return "option correct disabled";
    if (option === selected) return "option wrong disabled";
    return "option disabled";
  }

  return (
    <div className="app">
      <div className="card">
        <div className="top-bar">
          <span className="cat-badge">{question.category}</span>
          <Timer onTimeUp={handleTimeUp} resetKey={questionNumber} />
        </div>
        <ProgressBar current={questionNumber} total={total} />
        <p className="q-number">Question {questionNumber} of {total}</p>
        <p className="q-text">{question.question}</p>
        <div className="options">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={getOptionClass(option)}
              onClick={() => handleOption(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;