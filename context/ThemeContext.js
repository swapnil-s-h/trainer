import { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false);

  const theme = {
    background: dark ? "#121212" : "#f2f4f7",
    card: dark ? "#1e1e1e" : "#ffffff",
    text: dark ? "#ffffff" : "#000000",
  };

  return (
    <ThemeContext.Provider value={{ dark, setDark, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};