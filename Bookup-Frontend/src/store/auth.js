import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: null,
    role: null,
    isAuthenticated: false,
  }),
  getters: {
    // Example getter: check if user is logged in
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    // Example action: login user
    login(userData) {
      this.user = userData.user;
      this.token = userData.token;
      this.role = userData.role;
      this.isAuthenticated = true;
      // You might want to store the token in localStorage here
      // You might want to store the token in localStorage here
      localStorage.setItem("userName", userData.user);
      localStorage.setItem("userRole", userData.role);
      localStorage.setItem("userToken", userData.token);
    },
    // Example action: logout user
    logout() {
      this.user = null;
      this.token = null;
      this.role = null;
      this.isAuthenticated = false;
      localStorage.removeItem("userName");
      localStorage.removeItem("userToken");
      localStorage.removeItem("userRole");
    },
    // Example action: initialize store from localStorage
    initializeStore() {
      const token = localStorage.getItem("userToken");
      const user = localStorage.getItem("userName");
      const role = localStorage.getItem("userRole");

      if (token) {
        this.token = token;
        this.user = user;
        this.role = role;
        this.isAuthenticated = true;
      }
    },

    // Force reload from localStorage
    reloadFromStorage() {
      this.initializeStore();
    },
  },
});
