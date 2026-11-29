import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('wh_token') || null);
  const [loading, setLoading] = useState(true);
  const [hasAdmin, setHasAdmin] = useState(true);

  // Check auth status & current user on initial mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Check if an admin exists
        const statusRes = await api.get('/auth/status').catch(() => null);
        if (statusRes && statusRes.data) {
          setHasAdmin(statusRes.data.hasAdmin);
        }

        // Verify existing token
        if (token) {
          const res = await api.get('/auth/me');
          if (res.data && res.data.user) {
            setUser(res.data.user);
          } else {
            logout();
          }
        }
      } catch (err) {
        console.warn('[AuthContext] Session expired or server unreachable');
        logout();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [token]);

  // Login handler
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data && res.data.token) {
        localStorage.setItem('wh_token', res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        return { success: true };
      }
      return { success: false, message: 'Invalid response from server' };
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Login failed. Please check your credentials.';
      return { success: false, message: errorMsg };
    }
  };

  // Register initial admin handler
  const register = async (name, email, password) => {
    try {
      const res = await api.post('/auth/register', { name, email, password });
      if (res.data && res.data.token) {
        localStorage.setItem('wh_token', res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        setHasAdmin(true);
        return { success: true };
      }
      return { success: false, message: 'Registration failed' };
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Failed to register admin.';
      return { success: false, message: errorMsg };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('wh_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        hasAdmin,
        login,
        register,
        logout,
        setHasAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
