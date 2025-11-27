"use client";

import { useEffect, useState } from "react";

const themes = [
  { name: "Default", value: "default" },
  { name: "Dark", value: "dark" },
  { name: "Ocean", value: "ocean" },
  { name: "Forest", value: "forest" },
  { name: "Sunset", value: "sunset" },
];

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("default");

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "default";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 p-2 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-lg shadow-lg border border-gray-200 dark:border-gray-800">
      <select
        value={theme}
        onChange={(e) => handleThemeChange(e.target.value)}
        className="bg-transparent text-sm font-medium text-gray-800 dark:text-gray-200 focus:outline-none cursor-pointer"
      >
        {themes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}
