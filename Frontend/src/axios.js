import axios from "axios";

const isQaMode = import.meta.env.MODE === "qa";
const productionServiceUrl = "https://commune-szhf.onrender.com";
export const apiBaseUrl = import.meta.env.VITE_API_URL
  || (isQaMode
    ? "http://127.0.0.1:4002/api/v1"
    : import.meta.env.MODE === "development"
      ? "https://localhost:4001/api/v1"
      : `${productionServiceUrl}/api/v1`);
export const socketUrl = import.meta.env.VITE_SOCKET_URL
  || (isQaMode
    ? "http://127.0.0.1:4002"
    : import.meta.env.MODE === "development"
      ? "https://localhost:4001"
      : productionServiceUrl);

export const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});
axios.defaults.baseURL = apiBaseUrl;

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));
