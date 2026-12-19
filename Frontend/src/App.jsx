import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
import Home from './Home';
import Update from './Update';
import Signup from './Signup';
import Login from './components/Login';
import Event from './components/Event';
import ProfilePage from './ProfilePage';
import NotificationsPage from './NotificationsPage';
import NetworkPage from './components/NetworkPage';
import { useAuth } from './context/AuthProvider';
import ChatPage from './components/ChatPage.jsx';
import ErrorBoundary from './components/ErrorBoundary';
import CommuneIntelligence from './CommuneIntelligence';
import QaPeoplePage from './QaPeoplePage';

function App() {
  const { authUser } = useAuth();
  const location = useLocation();
  const [workspaceTab, setWorkspaceTab] = useState('Dashboard');
  const chromeHidden = ['/login','/signup'].includes(location.pathname);
  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#171915]">
      <div className="noise" />
      <ErrorBoundary>
        {!chromeHidden && <Navbar workspaceTab={workspaceTab} setWorkspaceTab={setWorkspaceTab} />}
        <div className={authUser && !chromeHidden ? 'pt-14 md:pl-64 md:pt-0' : ''}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/update" element={authUser ? <Update /> : <Navigate to="/signup" />} />
            <Route path="/signup" element={authUser ? <Navigate to="/intelligence" /> : <Signup />} />
            <Route path="/login" element={authUser ? <Navigate to="/intelligence" /> : <Login />} />
            <Route path="/event" element={<Event />} />
            <Route path="/profile/:username" element={<ProfilePage />} />
            {import.meta.env.VITE_QA_MODE === 'true' && (
              <Route
                path="/qa/people"
                element={authUser ? <QaPeoplePage /> : <Navigate to="/login" state={{ from: location }} />}
              />
            )}
            <Route path="/network" element={authUser ? <NetworkPage /> : <Navigate to="/login" />} />
            <Route path="/notifications" element={authUser ? <NotificationsPage /> : <Navigate to="/login" />} />
            <Route path="/chats" element={authUser ? <ChatPage /> : <Navigate to="/login" />} />
            <Route path="/intelligence" element={authUser ? <CommuneIntelligence tab={workspaceTab} setTab={setWorkspaceTab} /> : <Navigate to="/login" />} />
            <Route path="*" element={<main className="min-h-screen pt-32 text-center"><h1 className="display-serif text-5xl">Not found</h1><a className="mt-6 inline-block underline" href="/">Return home</a></main>} />
          </Routes>
        </div>
      </ErrorBoundary>
    </div>
  );
}

export default App;
