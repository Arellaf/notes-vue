import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
  state: () => ({
    isAuthOpen: false,
    authMode: "login",
  }),

  actions: {
    openLogin() {
      this.authMode = "login";
      this.isAuthOpen = true;
    },

    openRegister() {
      this.authMode = "register";
      this.isAuthOpen = true;
    },

    closeAuth() {
      this.isAuthOpen = false;
    },

    toggleAuthMode() {
      this.authMode =
        this.authMode === "login"
          ? "register"
          : "login";
    },
  },
});