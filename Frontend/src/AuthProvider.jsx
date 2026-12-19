import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiBaseUrl, socketUrl } from './axios.js';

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
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(true);

  // React Query for authUser
  const { data: authUser } = useQuery({
    queryKey: ['authUser'],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get('/user/auth/user');
        localStorage.setItem('User', JSON.stringify(response.data));
        return response.data;
      } catch (error) {
        console.error('Error fetching user data:', error);
        navigate('/login');
        return null;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  useEffect(() => {
    console.log('Updated authUser:', authUser);
  }, [authUser]);

  const logout = () => {
    localStorage.removeItem('User');
    localStorage.removeItem('token');
    queryClient.invalidateQueries(['authUser']);
    navigate('/');
  };

  const value = {
    authUser,
    setAuthUser: (user) => {
      localStorage.setItem('User', JSON.stringify(user));
      queryClient.setQueryData(['authUser'], user);
    },
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Updated WebSocket connection
const socket = io(socketUrl, {
  transports: ['websocket', 'polling'],
  secure: socketUrl.startsWith('https:'),
  withCredentials: true,
});

const useSocket = () => {
  const { authUser } = useContext(AuthContext);
  const [onlineUsers, setOnlineUsers] = useState([]);
  
  useEffect(() => {
    if (!authUser || socket.connected) return;

    const connectSocket = () => {
      socket.connect();
      socket.emit('authenticate', { userId: authUser._id });
    };

    const handleOnlineUsers = (userIds) => {
      setOnlineUsers(userIds);
    };

    socket.on('getOnlineUsers', handleOnlineUsers);
    connectSocket();

    return () => {
      socket.off('getOnlineUsers', handleOnlineUsers);
      if (socket.connected) socket.disconnect();
    };
  }, [authUser]);

  return { onlineUsers };
};

export const useAuth = () => useContext(AuthContext);
export { useSocket };
