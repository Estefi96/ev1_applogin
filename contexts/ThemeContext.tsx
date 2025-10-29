import React, { createContext, ReactNode, useContext, useState } from "react";

export type ThemeMode = "light" | "dark";

interface ThemeColors {
  background: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  accent: string;
  border: string;
  inputBackground: string;
  error: string;
  success: string;
  gradient1: string;
  gradient2: string;
}

interface ThemeContextType {
  theme: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: "#f0f4f8",
  cardBackground: "#ffffff",
  text: "#1a1a2e",
  textSecondary: "#6b7280",
  primary: "#6366f1",
  secondary: "#8b5cf6",
  accent: "#ec4899",
  border: "#e5e7eb",
  inputBackground: "#f9fafb",
  error: "#ef4444",
  success: "#10b981",
  gradient1: "#6366f1",
  gradient2: "#8b5cf6",
};

const darkColors: ThemeColors = {
  background: "#0f172a",
  cardBackground: "#1e293b",
  text: "#f1f5f9",
  textSecondary: "#94a3b8",
  primary: "#818cf8",
  secondary: "#a78bfa",
  accent: "#f472b6",
  border: "#334155",
  inputBackground: "#0f172a",
  error: "#f87171",
  success: "#34d399",
  gradient1: "#818cf8",
  gradient2: "#a78bfa",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const colors = theme === "light" ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
