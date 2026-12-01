import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="link-icon group"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 transition-transform group-hover:rotate-90" aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5 transition-transform group-hover:-rotate-90" aria-hidden="true" />
      )}
    </button>
  );
}