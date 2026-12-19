import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { apiBaseUrl } from '../axios.js';

// Create the AuthContext
export const AuthContext = createContext();

// Create an Axios instance
const axiosInstance = axios.create({ baseURL: apiBaseUrl });

// Set the default Authorization header with the token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// AuthProvider component
export default function AuthProvider({ children }) {
  const initialAuthUser = localStorage.getItem('User');
  const [authUser, setAuthUser] = useState(
    initialAuthUser ? JSON.parse(initialAuthUser) : undefined
  );

  const navigate = useNavigate();

  // Fetch user data if not already available and if not logged out
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get('/user/auth/user');
        setAuthUser(response.data);
        localStorage.setItem('User', JSON.stringify(response.data));
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    if (!authUser && localStorage.getItem('User')) {
      fetchUser();
    }
  }, [authUser]);

  // Logout function
  const logout = () => {
    // Remove user and token (if stored) from localStorage
    localStorage.removeItem('User');
    localStorage.removeItem('token'); // If you're storing a token separately

    // Reset the authUser state
    setAuthUser(undefined);

    // Redirect to home or login page
    navigate('/');
  };

  return (
    <AuthContext.Provider value={[authUser, setAuthUser, logout]}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use AuthContext
export const useAuth = () => useContext(AuthContext);
