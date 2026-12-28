import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { authService } from '../services/api/authService';
import { DEMO_MODE } from '../services/api/client';
import { INITIAL_MOCK_USERS } from '../constants/mockData';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    async function initAuth() {
      const storedToken = localStorage.getItem('roadmate_token');
      const storedRefresh = localStorage.getItem('roadmate_refresh_token');
      const storedUser = localStorage.getItem('roadmate_user');

      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          setRefreshToken(storedRefresh);
          setUser(JSON.parse(storedUser));
          
          // Verify with backend
          const me = await authService.getMe();
          if (me) {
            setUser(me);
            localStorage.setItem('roadmate_user', JSON.stringify(me));
          }
        } catch (err) {
          console.warn('Session verification failed, keeping cached or resetting', err);
          if (!DEMO_MODE) {
            localStorage.removeItem('roadmate_token');
            localStorage.removeItem('roadmate_refresh_token');
            localStorage.removeItem('roadmate_user');
            setToken(null);
            setUser(null);
          }
        }
      } else if (DEMO_MODE) {
        // Default seed to Commuter for frictionless portfolio demo exploration
        const defaultUser = INITIAL_MOCK_USERS[0];
        setUser(defaultUser);
        setToken('mock_jwt_access_token_1');
        localStorage.setItem('roadmate_user', JSON.stringify(defaultUser));
        localStorage.setItem('roadmate_token', 'mock_jwt_access_token_1');
      }
      setIsLoading(false);
    }
    initAuth();
  }, []);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const data = await authService.login(credentials);
      setToken(data.access);
      setRefreshToken(data.refresh);
      setUser(data.user);
      localStorage.setItem('roadmate_token', data.access);
      if (data.refresh) localStorage.setItem('roadmate_refresh_token', data.refresh);
      localStorage.setItem('roadmate_user', JSON.stringify(data.user));
      return data.user;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (formData) => {
    setIsLoading(true);
    try {
      const data = await authService.register(formData);
      setToken(data.access);
      setRefreshToken(data.refresh);
      setUser(data.user);
      localStorage.setItem('roadmate_token', data.access);
      if (data.refresh) localStorage.setItem('roadmate_refresh_token', data.refresh);
      localStorage.setItem('roadmate_user', JSON.stringify(data.user));
      return data.user;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // ignore
    }
    setUser(null);
    setToken(null);
    setRefreshToken(null);
    localStorage.removeItem('roadmate_token');
    localStorage.removeItem('roadmate_refresh_token');
    localStorage.removeItem('roadmate_user');
    localStorage.removeItem('roadmate_active_request');
  };

  // Demo Switcher: Instantly switch between Commuter, Provider, and Admin roles
  const switchDemoRole = useCallback((roleName) => {
    if (!DEMO_MODE) return null;
    const targetUser = INITIAL_MOCK_USERS.find(u => u.role === roleName) || INITIAL_MOCK_USERS[0];
    setUser(targetUser);
    const mockToken = `mock_jwt_access_token_${targetUser.id}_${Date.now()}`;
    setToken(mockToken);
    localStorage.setItem('roadmate_user', JSON.stringify(targetUser));
    localStorage.setItem('roadmate_token', mockToken);
    return targetUser;
  }, []);

  const value = {
    user,
    token,
    refreshToken,
    role: user?.role || 'COMMUTER',
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    switchDemoRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
