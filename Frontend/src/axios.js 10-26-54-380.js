import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: import.meta.env.MODE === "development" ? "http://localhost:4001/api/v1" : "/api/v1",
    withCredentials: true,
});

// Add a request interceptor to include the token in the headers
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // Assuming the token is stored in local storage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Set the Authorization header
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
