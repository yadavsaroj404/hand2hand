"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import mockBackend from '@/lib/mockBackend';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Check if user is logged in on app start
    const currentUser = mockBackend.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      loadNotifications(currentUser.id);
    }
    setLoading(false);
  }, []);

  const loadNotifications = async (userId) => {
    try {
      const response = await mockBackend.getNotifications(userId);
      if (response.success) {
        setNotifications(response.notifications);
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await mockBackend.login(email, password);
      
      if (response.success) {
        setUser(response.user);
        await loadNotifications(response.user.id);
        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    try {
      setLoading(true);
      const response = await mockBackend.signup(userData);
      
      if (response.success) {
        setUser(response.user);
        await loadNotifications(response.user.id);
        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: 'Signup failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await mockBackend.logout();
      setUser(null);
      setNotifications([]);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Logout failed' };
    }
  };

  const updateUser = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  };

  const refreshNotifications = async () => {
    if (user) {
      await loadNotifications(user.id);
    }
  };

  const markNotificationAsRead = async (notificationId) => {
    try {
      await mockBackend.markNotificationAsRead(notificationId);
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId 
            ? { ...notif, read: true }
            : notif
        )
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const getUnreadCount = () => {
    return notifications.filter(notif => !notif.read).length;
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    loading,
    notifications,
    isAuthenticated,
    login,
    signup,
    logout,
    updateUser,
    refreshNotifications,
    markNotificationAsRead,
    getUnreadCount
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;