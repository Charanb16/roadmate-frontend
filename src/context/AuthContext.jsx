import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/api/authService';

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
          // Keep the cached session if the network is down; drop it if the server refused it.
          if (err.response) {
            localStorage.removeItem('roadmate_token');
            localStorage.removeItem('roadmate_refresh_token');
            localStorage.removeItem('roadmate_user');
            setToken(null);
            setUser(null);
          }
        }
      }
      setIsLoading(false);
    }
    initAuth();
  }, []);

  const startSession = (data) => {
    setToken(data.access);
    setRefreshToken(data.refresh);
    setUser(data.user);
    localStorage.setItem('roadmate_token', data.access);
    if (data.refresh) localStorage.setItem('roadmate_refresh_token', data.refresh);
    localStorage.setItem('roadmate_user', JSON.stringify(data.user));
    return data.user;
  };

  // The forms show their own spinner; the app-wide loading flag would unmount them and lose errors.
  const login = async (credentials) => startSession(await authService.login(credentials));
  const register = async (formData) => startSession(await authService.register(formData));

  const updateProfile = async (changes) => {
    const me = await authService.updateMe(changes);
    setUser(me);
    localStorage.setItem('roadmate_user', JSON.stringify(me));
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
  };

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
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
