
import axios from "axios";

const api = axios.create({
  baseURL: "https://workintech-ecommerce.onrender.com",
});

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("authToken") ||
      sessionStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
