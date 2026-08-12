import React from "react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      id="theme-switcher-floating"
      className="fixed bottom-6 right-6 z-[9999] flex items-center space-x-2 rounded-full border border-white/30 bg-black/70 backdrop-blur-xl px-4 py-2.5 text-xs font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      title="Toggle Dual Theme (Dark Cosmic / Light Dreamy)"
    >
      {theme === "dark" ? (
        <>
          <Sun className="w-4 h-4 text-[#F5D9A0] animate-spin-slow" />
          <span>☀️ Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-[#B8A1E3]" />
          <span>🌙 Dark</span>
        </>
      )}
    </button>
  );
};
