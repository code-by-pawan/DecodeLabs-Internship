import React, { createContext, useContext, useEffect, useState } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load and verify credentials on start
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (!token || !savedUser) {
        setLoading(false);
        return;
      }

      try {
        // Set user from storage first to allow immediate UI load
        setUser(JSON.parse(savedUser));
        
        // Query backend to verify token is active
        const res = await API.get('/auth/me');
        if (res.data && res.data.success) {
          setUser(res.data.user);
          localStorage.setItem('user', JSON.stringify(res.data.user));
        } else {
          logout();
        }
      } catch (err) {
        console.error('Failed to verify session token:', err.message);
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Login handler
  const login = async (email, password) => {
    try {
      const res = await API.post('/auth/login', { email, password });
      if (res.data && res.data.success) {
        const { token, user: loggedUser } = res.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(loggedUser));
        setUser(loggedUser);
        return { success: true };
      }
      return { success: false, error: 'Login failed' };
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Server error, failed to login';
      return { success: false, error: errorMsg };
    }
  };

  // Registration handler
  const register = async (name, email, password, avatar) => {
    try {
      const res = await API.post('/auth/register', { name, email, password, avatar });
      if (res.data && res.data.success) {
        const { token, user: registeredUser } = res.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(registeredUser));
        setUser(registeredUser);
        return { success: true };
      }
      return { success: false, error: 'Registration failed' };
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Server error, registration failed';
      return { success: false, error: errorMsg };
    }
  };

  // Profile updater (updates local context when user changes settings)
  const updateProfile = async (updatedData) => {
    try {
      const res = await API.put(`/users/${user.id}`, updatedData);
      if (res.data && res.data.success) {
        const freshUser = {
          ...user,
          name: res.data.user.name,
          avatar: res.data.user.avatar,
          role: res.data.user.role || user.role,
        };
        localStorage.setItem('user', JSON.stringify(freshUser));
        setUser(freshUser);
        return { success: true };
      }
      return { success: false, error: 'Failed to update profile' };
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Server error, update failed';
      return { success: false, error: errorMsg };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
