import React, { createContext, useContext, useState } from "react";
import "./App.css";


const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app ${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};

const Content = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="content">
      <h1>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora repudiandae a voluptatem repellendus quae maiores magnam cupiditate! Nesciunt facere ab aliquid id amet! Nobis maiores harum, tempore rerum commodi vero!</h1>
      <p>
        The current theme is <strong>{theme.toUpperCase()}</strong>.
      </p>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
};


const App = () => {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
};

export default App;
