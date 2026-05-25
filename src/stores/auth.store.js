import { defineStore } from "pinia";
import { getMe, logoutUser } from "@/api/auth.api"; 

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    isAuthReady: false,
    token: localStorage.getItem("accessToken") || null,
  }),

  actions: {
    async loadUser() {
      if (!this.token) {
        this.user = null;
        this.isAuthReady = true;
        return;
      }

      try {
        const userData = await getMe();
        this.user = userData;
      } catch (err) {
        this.user = null;
        this.token = null;
        localStorage.removeItem("accessToken");
      } finally {
        this.isAuthReady = true;
      }
    },

    setUser(user, token = null) {
      this.user = user;

      if (token) {
        this.token = token;
        localStorage.setItem("accessToken", token);
      }
    },

    async logout() {
      try {
        await logoutUser();
      } catch (e) {
        console.error("Logout error:", e);
      }

      this.user = null;
      this.token = null;
      localStorage.removeItem("accessToken");
    },
  },
});