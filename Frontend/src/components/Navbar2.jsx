import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance as axios } from "../axios.js";
import { Link } from "react-router-dom";
import { Bell, Home, LogOut, User, Users } from "lucide-react";

const Navbar2 = () => {
  const { data: authUser, isLoading: isAuthLoading, isError: isAuthError } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const res = await axios.get("/user/auth/user", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return res.data;
    },
    enabled: !!localStorage.getItem("token"), // Only fetch if token exists
  });

  const queryClient = useQueryClient();
  const token = localStorage.getItem("token");

  // Fetch notifications with better error handling and loading state
  const { data: notifications = [], isLoading: isNotificationsLoading, isError: isNotificationsError } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await axios.get("/notifications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    enabled: !!authUser, // Only fetch if authUser exists
  });

  // Fetch connection requests with better error handling and loading state
  const { data: connectionRequests = [], isLoading: isConnectionLoading, isError: isConnectionError } = useQuery({
    queryKey: ["connectionRequests"],
    queryFn: async () => {
      const res = await axios.get("/connections/requests", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    enabled: !!authUser, // Only fetch if authUser exists
  });

  // Logout mutation
  const { mutate: logout, isLoading: isLogoutLoading } = useMutation({
    mutationFn: async () => {
      await axios.post("/auth/logout", null, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      localStorage.removeItem("token");
    },
    onError: (error) => {
      console.error("Logout Error:", error);
    },
  });

  // Calculate unread counts
  const unreadNotificationCount = notifications.filter((notif) => !notif.read).length || 0;
  const unreadConnectionRequestsCount = connectionRequests.length || 0;

  if (isAuthLoading || isNotificationsLoading || isConnectionLoading) {
    return (
      <nav className="bg-secondary shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <img className="h-8 rounded" src="/small-logo.png" alt="LinkedIn" />
              </Link>
            </div>
            <div className="flex items-center gap-2 md:gap-6">
              <span>Loading...</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  if (isAuthError) {
    return (
      <nav className="bg-secondary shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <img className="h-8 rounded" src="/small-logo.png" alt="LinkedIn" />
              </Link>
            </div>
            <div className="flex items-center gap-2 md:gap-6">
              <span>Error loading user data. Please refresh the page.</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Check if authUser is defined before accessing its properties
  if (!authUser) {
    return (
      <nav className="bg-secondary shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <img className="h-8 rounded" src="/small-logo.png" alt="Commune" />
              </Link>
            </div>
            <div className="flex items-center gap-2 md:gap-6">
              <span>User not authenticated.</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-secondary shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <img className="h-8 rounded" src="/small-logo.png" alt="LinkedIn" />
            </Link>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            {authUser ? (
              <>
                <Link to={"/"} className="text-neutral flex flex-col items-center">
                  <Home size={20} />
                  <span className="text-xs hidden md:block">Home</span>
                </Link>
                <Link to="/network" className="text-neutral flex flex-col items-center relative">
                  <Users size={20} />
                  <span className="text-xs hidden md:block">My Network</span>
                  {unreadConnectionRequestsCount > 0 && (
                    <span className="absolute -top-1 -right-1 md:right-4 bg-blue-500 text-white text-xs rounded-full size-3 md:size-4 flex items-center justify-center">
                      {unreadConnectionRequestsCount}
                    </span>
                  )}
                </Link>
                <Link to="/notifications" className="text-neutral flex flex-col items-center relative">
                  <Bell size={20} />
                  <span className="text-xs hidden md:block">Notifications</span>
                  {unreadNotificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 md:right-4 bg-blue-500 text-white text-xs rounded-full size-3 md:size-4 flex items-center justify-center">
                      {unreadNotificationCount}
                    </span>
                  )}
                </Link>
                <Link to={`/profile/${authUser.username}`} className="text-neutral flex flex-col items-center">
                  <User size={20} />
                  <span className="text-xs hidden md:block">Me</span>
                </Link>
                <button
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
                  onClick={() => logout()}
                  disabled={isLogoutLoading}
                >
                  <LogOut size={20} />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Sign In
                </Link>
                <Link to="/signup" className="btn btn-primary">
                  Join now
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
