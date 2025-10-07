import React from "react";

function ThemeToggle({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
    <div id="hello"className="toggle-box">

      <div className={`toggle-switch ${theme}`} onClick={toggleTheme}>
        <div className="toggle-circle"></div>
      </div>

      <span className="toggle-label">
        {theme === "light" ? "☀️" : "🌑"}
      </span>

    </div>
  );
}
export default ThemeToggle;


