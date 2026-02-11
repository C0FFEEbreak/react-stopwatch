import { useState, useEffect, useRef } from "react";
import ThemeButton from "./ThemeButton";
import ThemePreview from "./ThemePreview";
import "./App.css";

// Stopwatch Component
function Stopwatch() {
  const [time, setTime] = useState({ mins: 0, secs: 0, millis: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          let { mins, secs, millis } = prev;
          millis++;
          if (millis === 100) {
            millis = 0;
            secs++;
          }
          if (secs === 60) {
            secs = 0;
            mins++;
          }
          return { mins, secs, millis };
        });
      }, 10);
    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStartPause = () => setIsRunning((prev) => !prev);
  const handleReset = () => {
    clearInterval(intervalRef.current);
    setTime({ mins: 0, secs: 0, millis: 0 });
    setIsRunning(false);
  };

  const formatTime = () => {
    const { mins, secs, millis } = time;
    return `${mins < 10 ? "0" : ""}${mins}:${
      secs < 10 ? "0" : ""
    }${secs}:${millis < 10 ? "0" : ""}${millis}`;
  };

  return (
    <div className="stopwatch-container">
      <div id="timer">{formatTime()}</div>
      <div className="buttons">
        <button onClick={handleStartPause}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

// Main Component
function App() {
  const themes = ["light", "dark", "blue"];
  const themeColors = {
    light: "#6F7D8C",
    dark: "#333",
    blue: "#1c2a3a"
  };

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const switchTo = (themeName) => setTheme(themeName);

  return (
    <div className={`app-container ${theme}`}>
      <h1>React Theme & Stopwatch</h1>

      <div className="cycle-wrap">
        <ThemeButton label="Cycle Theme" onClick={toggleTheme} />
      </div>

      <ThemePreview
        themes={themes}
        themeColors={themeColors}
        currentTheme={theme}
        onSelectTheme={switchTo}
      />

      <Stopwatch />
    </div>
  );
}

export default App;
