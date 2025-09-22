"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import mockBackend from '@/lib/mockBackend';
import { User, Notification, AuthResponse, ApiResponse } from '@/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  notifications: Notification[];
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  signup: (userData: Partial<User>) => Promise<AuthResponse>;
  logout: () => Promise<ApiResponse>;
  updateUser: (updatedData: Partial<User>) => void;
  refreshNotifications: () => Promise<void>;
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  getUnreadCount: () => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Check if user is logged in on app start
    const currentUser = mockBackend.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      loadNotifications(currentUser.id);
    }
    setLoading(false);
  }, []);

  const loadNotifications = async (userId: string): Promise<void> => {
    try {
      const response = await mockBackend.getNotifications(userId);
      if (response.success && response.data) {
        setNotifications(response.data);
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const login = async (email: string, password: string): Promise<AuthResponse> => {
    try {
      setLoading(true);
      const response = await mockBackend.login(email, password);
      
      if (response.success && response.user) {
        setUser(response.user);
        await loadNotifications(response.user.id);
        return { success: true, user: response.user };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData: Partial<User>): Promise<AuthResponse> => {
    try {
      setLoading(true);
      const response = await mockBackend.signup(userData);
      
      if (response.success && response.user) {
        setUser(response.user);
        await loadNotifications(response.user.id);
        return { success: true, user: response.user };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: 'Signup failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<ApiResponse> => {
    try {
      await mockBackend.logout();
      setUser(null);
      setNotifications([]);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Logout failed' };
    }
  };

  const updateUser = (updatedData: Partial<User>): void => {
    setUser(prev => prev ? { ...prev, ...updatedData } : null);
  };

  const refreshNotifications = async (): Promise<void> => {
    if (user) {
      await loadNotifications(user.id);
    }
  };

  const markNotificationAsRead = async (notificationId: string): Promise<void> => {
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

  const getUnreadCount = (): number => {
    return notifications.filter(notif => !notif.read).length;
  };

  const isAuthenticated = !!user;

  const value: AuthContextType = {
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