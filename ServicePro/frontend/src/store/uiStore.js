// uiStore.js
import { create } from "zustand";

export const useUIStore = create((set) => ({
  theme: localStorage.getItem("theme") || "light",

  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";

      localStorage.setItem("theme", newTheme);

      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      return { theme: newTheme };
    }),

  initTheme: () => {
    const saved = localStorage.getItem("theme") || "light";

    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    }
  },
}));