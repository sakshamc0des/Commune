import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { axiosInstance as axios, socketUrl } from '../axios.js';

export const AuthContext = createContext(null);

export const socket = io(socketUrl, {
  autoConnect: false,
  transports: ['websocket', 'polling'],
  secure: socketUrl.startsWith('https:'),
});

export default function AuthProvider({ children }) {
  const stored = localStorage.getItem('User');
  const [authUser, setAuthUser] = useState(stored ? JSON.parse(stored) : null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { setLoading(false); return; }
    setLoading(true);
    axios.get('/user/auth/user', { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => { setAuthUser(data); localStorage.setItem('User', JSON.stringify(data)); })
      .catch(() => { localStorage.removeItem('token'); localStorage.removeItem('User'); setAuthUser(null); })
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.removeItem('User'); localStorage.removeItem('token'); setAuthUser(null);
  };

  useEffect(() => {
    if (!authUser) return;
    socket.auth = { token: localStorage.getItem('token') };
    socket.connect();
    return () => socket.disconnect();
  }, [authUser]);

  return <AuthContext.Provider value={{ authUser, setAuthUser, logout, loading }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
