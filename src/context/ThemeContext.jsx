import { useEffect } from "react";

import { ThemeContext } from "./hooks";

export const ThemeProvider = ({ children }) => {
  // Always force dark theme
  const theme = "dark";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
    root.classList.remove("light");
    localStorage.setItem("portfolio_theme", "dark");
  }, []);

  const toggleTheme = () => {};

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
