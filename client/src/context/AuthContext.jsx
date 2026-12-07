import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { setAuthToken } from '../services/api';
import { sha256Hex } from '../utils/sha256';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Strictly in-memory token: never persisted across page refreshes
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasAdmin, setHasAdmin] = useState(true);

  // Clear any legacy stored tokens on mount so refresh always requires password
  useEffect(() => {
    try {
      localStorage.removeItem('wh_token');
      sessionStorage.removeItem('wh_token');
    } catch (_) {}
    setAuthToken(null);

    const initializeAuth = async () => {
      try {
        const statusRes = await api.get('/auth/status').catch(() => null);
        if (statusRes && statusRes.data) {
          setHasAdmin(statusRes.data.hasAdmin);
        }
      } catch (err) {
        console.warn('[AuthContext] Init warning:', err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login handler (hashes both username/email and password with SHA-256 before network transmission)
  const login = async (email, password) => {
    try {
      const cleanEmail = String(email || '').toLowerCase().trim();
      const [emailHash, passwordHash] = await Promise.all([
        sha256Hex(cleanEmail),
        sha256Hex(password),
      ]);

      const res = await api.post('/auth/login', {
        emailHash,
        passwordHash,
        encryption: 'SHA-256',
      });
      if (res.data && res.data.token) {
        setAuthToken(res.data.token);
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
        setAuthToken(res.data.token);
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
    try {
      localStorage.removeItem('wh_token');
      sessionStorage.removeItem('wh_token');
    } catch (_) {}
    setAuthToken(null);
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
