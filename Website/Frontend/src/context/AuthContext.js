import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../utils/api';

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

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('currentUser');
        if (token && savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Error loading saved user:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      // Clear any existing auth data first
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');

      const response = await auth.login({ email, password });
      const { user, token } = response;

      // Store new auth data
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      setUser(user);

      return { success: true, user };
    } catch (error) {
      // Clear any partial auth data on error
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
      setUser(null);

      return {
        success: false,
        error: error.userMessage || error.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await auth.register(userData);
      const { user, token } = response;

      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      setUser(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.userMessage || error.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    // Clear all authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('pendingBooking');

    // Clear any other user-related data
    sessionStorage.clear();

    // Reset user state
    setUser(null);

    // Force a page reload to clear any cached state
    window.location.href = '/';
  };

  const updateProfile = async (profileData) => {
    try {
      const updatedUser = { ...user, ...profileData };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Profile update failed'
      };
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.isAdmin || false
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};