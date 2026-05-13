// authStore.js
import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,

  /* ========================= */
  /* 🔐 SET AUTH */
  /* ========================= */
  setAuth: ({ user, accessToken }) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("user", JSON.stringify(user));

    set({
      user,
      accessToken,
      isAuthenticated: true,
    });
  },

  /* ========================= */
  /* ♻️ HYDRATE */
  /* ========================= */
  hydrate: () => {
    const token = localStorage.getItem("accessToken");
    const user = localStorage.getItem("user");

    if (token && user) {
      set({
        accessToken: token,
        user: JSON.parse(user),
        isAuthenticated: true,
      });
    }
  },

  /* ========================= */
  /* 🚪 LOGOUT */
  /* ========================= */
  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
    });
  },
}));