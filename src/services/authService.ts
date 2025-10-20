export const authService = {
  // Check if user is authenticated (based on localStorage)
  isAuthenticated: (): boolean => {
    return localStorage.getItem("isAuthenticated") === "true";
  },

  // Set authentication status
  setAuthenticated: (status: boolean) => {
    if (status) {
      localStorage.setItem("isAuthenticated", "true");
    } else {
      localStorage.removeItem("isAuthenticated");
    }
  },

  // Login by redirecting to OAuth provider
  login: () => {
    window.location.href = "http://localhost:9090/auth/login";
  },

  // Logout by redirecting to logout endpoint
  logout: () => {
    authService.setAuthenticated(false);
    window.location.href = "http://localhost:9090/auth/logout";
  },
};
