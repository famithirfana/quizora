import { useState, useEffect } from "react";

function Timer({ onTimeUp, resetKey }) {
    const [seconds, setSeconds] = useState(30);

    useEffect(() => {
        setSeconds(30);
    }, [resetKey]);

    useEffect(() => {
        if (seconds === 0) {
            onTimeUp();
            return;
        }

        const time = setInterval(() => {
            setSeconds((prev) => prev -1);
        }, 1000);

        return () => clearInterval(time);
    }, [seconds]);

    return ( 
       <span className={`timer-badge ${seconds <= 10 ? "danger" : ""}`}>
  ⏱ 0:{seconds < 10 ? `0${seconds}` : seconds}
</span>

    );
    }
export default Timer;