import { useEffect, useState } from "react";

function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 36);

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onFinish();
      }, 600);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className="splash-screen"
      style={{
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.6s ease",
      }}
    >
      <div className="splash-logo">
        <div style={{ fontSize: "64px", marginBottom: "16px" }}>⚡</div>
        <div className="splash-logo-text">Quizora</div>
      </div>

      <p className="splash-tagline">Test · Learn · Grow</p>

      <div className="splash-loader">
        <div
          className="splash-loader-bar"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default SplashScreen;