import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { readTheme, writeTheme, type Theme } from "@/lib/theme";

export function ThemeToggle({ className = "theme-toggle" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  const toggle = () => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    writeTheme(next);
    setTheme(next);
  };

  const isDark = theme === "dark";
  const label = theme
    ? `Switch to ${isDark ? "light" : "dark"} mode`
    : "Switch colour theme";

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      aria-label={label}
      title={label}
      aria-pressed={theme ? isDark : undefined}
    >
      <Sun className="theme-icon-sun" size={18} aria-hidden />
      <Moon className="theme-icon-moon" size={18} aria-hidden />
    </button>
  );
}
