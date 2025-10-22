import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://157.90.22.72/api",
  headers: { Accept: "application/json" },
});

// Request interceptor → her isteğe token ekle
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
