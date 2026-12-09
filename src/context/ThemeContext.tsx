import { createContext, useContext } from "react";
import { useTheme } from "../hooks/useTheme";

type ThemeContextType = {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
};

export const themeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeValue = useTheme();

  return (
    <themeContext.Provider value={themeValue}>{children}</themeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(themeContext);

  if (!context) {
    throw new Error("useThemeContext must be used inside ThemeProvider");
  }

  return context;
}
