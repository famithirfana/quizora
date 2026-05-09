import { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email";
    }

    return newErrors;
  }

  function handleSubmit() {
    const foundErrors = validate();

    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    const user = { name, email };
    localStorage.setItem("quizUser", JSON.stringify(user));
    onLogin(user);
  }

  return (
    <div className="app">
      <div className="card">
        <div className="login-screen">

          <div className="login-logo">🎓</div>
          <div className="login-logo-text">Quizora</div>

          <p className="subtitle">
            Welcome to Quizora! Test your knowledge
            across multiple categories. Enter your
            details to begin!
          </p>

          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="e.g. Jungkook"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && (
              <p className="error-msg">{errors.name}</p>
            )}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. jungkook@bts.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && (
              <p className="error-msg">{errors.email}</p>
            )}
          </div>

          <button className="btn-primary" onClick={handleSubmit}>
            Start Quiz →
          </button>

          <p className="login-footer">
            No account needed · Just for Personalisation
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;