import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Backend API URL
});

// Attach token from localStorage automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    // Some backends are picky about spacing/format
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

export default api;
