const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. src/context/AuthContext.jsx
write('src/context/AuthContext.jsx', `
import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { authService } from '../services/api/authService';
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
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          }
        }
      } else {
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
  };

  // Demo Switcher: Instantly switch between Commuter, Provider, and Admin roles
  const switchDemoRole = useCallback((roleName) => {
    const targetUser = INITIAL_MOCK_USERS.find(u => u.role === roleName) || INITIAL_MOCK_USERS[0];
    setUser(targetUser);
    const mockToken = \`mock_jwt_access_token_\${targetUser.id}_\${Date.now()}\`;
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
`);

// 2. src/context/NotificationContext.jsx
write('src/context/NotificationContext.jsx', `
import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { notificationService } from '../services/api/notificationService';
import { INITIAL_MOCK_NOTIFICATIONS } from '../constants/mockData';

export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [notifications, setNotifications] = useState(INITIAL_MOCK_NOTIFICATIONS);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationService.getNotifications();
      if (Array.isArray(data)) {
        setNotifications(data);
      }
    } catch (e) {
      // fallback to mock
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, duration }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const markAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (e) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <NotificationContext.Provider value={{
      toasts,
      showToast,
      removeToast,
      notifications,
      unreadCount,
      isDrawerOpen,
      setIsDrawerOpen,
      markAsRead,
      fetchNotifications
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within NotificationProvider');
  return context;
}
`);

// 3. src/context/ActiveJobContext.jsx
write('src/context/ActiveJobContext.jsx', `
import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { assistanceService } from '../services/api/assistanceService';
import { INITIAL_MOCK_REQUESTS } from '../constants/mockData';
import { useNotification } from './NotificationContext';

export const ActiveJobContext = createContext(null);

export function ActiveJobProvider({ children }) {
  const { showToast } = useNotification();
  
  // Find currently active request if any
  const [activeRequest, setActiveRequest] = useState(() => {
    const stored = localStorage.getItem('roadmate_active_request');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) {}
    }
    // Return first pending or in-progress request from seed or null
    return null;
  });

  // Simulated Specialist GPS Position & Movement
  const [specialistLocation, setSpecialistLocation] = useState({
    lat: 17.7215,
    lng: 83.2985,
    heading: 45
  });

  const [etaMinutes, setEtaMinutes] = useState(14);
  const [travelDistanceKm, setTravelDistanceKm] = useState(4.2);

  // Sync to localStorage
  useEffect(() => {
    if (activeRequest) {
      localStorage.setItem('roadmate_active_request', JSON.stringify(activeRequest));
    } else {
      localStorage.removeItem('roadmate_active_request');
    }
  }, [activeRequest]);

  // Simulated GPS Movement & Step Progression Loop
  useEffect(() => {
    if (!activeRequest || activeRequest.status === 'COMPLETED' || activeRequest.status === 'CANCELLED') {
      return;
    }

    if (activeRequest.status === 'TRAVELLING' || activeRequest.status === 'ACCEPTED') {
      const interval = setInterval(() => {
        setEtaMinutes(prev => {
          if (prev <= 1) {
            // Auto advance to ARRIVED
            if (activeRequest.status === 'TRAVELLING') {
              updateActiveStatus('ARRIVED');
              showToast('Your specialist Rajesh Kumar has arrived at your location!', 'success');
            }
            return 0;
          }
          return Math.max(0, prev - 1);
        });

        setTravelDistanceKm(prev => Math.max(0.1, Number((prev - 0.3).toFixed(1))));

        // Interpolate specialist position closer to commuter (17.6868, 83.2185)
        setSpecialistLocation(prev => {
          const targetLat = activeRequest.latitude || 17.6868;
          const targetLng = activeRequest.longitude || 83.2185;
          const newLat = prev.lat + (targetLat - prev.lat) * 0.08;
          const newLng = prev.lng + (targetLng - prev.lng) * 0.08;
          return { lat: newLat, lng: newLng, heading: 45 };
        });
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [activeRequest, showToast]);

  const startNewRequest = useCallback((requestData) => {
    setActiveRequest(requestData);
    setEtaMinutes(14);
    setTravelDistanceKm(4.2);
    setSpecialistLocation({ lat: 17.7215, lng: 83.2985, heading: 45 });
  }, []);

  const updateActiveStatus = useCallback(async (newStatus, patchData = {}) => {
    if (!activeRequest) return;
    const updated = { ...activeRequest, status: newStatus, ...patchData };
    setActiveRequest(updated);

    try {
      await assistanceService.updateRequest(activeRequest.id, { status: newStatus, ...patchData });
    } catch (e) {
      // handled
    }
  }, [activeRequest]);

  const cancelActiveJob = useCallback(async (reason) => {
    if (!activeRequest) return;
    try {
      await assistanceService.cancelRequest(activeRequest.id, reason);
    } catch (e) {}
    setActiveRequest(null);
    showToast('Assistance request cancelled', 'info');
  }, [activeRequest, showToast]);

  const completeActiveJob = useCallback(async (amount) => {
    if (!activeRequest) return;
    try {
      await assistanceService.completeRequest(activeRequest.id, { amount });
    } catch (e) {}
    setActiveRequest(prev => prev ? { ...prev, status: 'COMPLETED', completed_at: new Date().toISOString() } : null);
    showToast('Service completed successfully! Please rate your experience.', 'success');
  }, [activeRequest, showToast]);

  const clearActiveJob = useCallback(() => {
    setActiveRequest(null);
  }, []);

  return (
    <ActiveJobContext.Provider value={{
      activeRequest,
      specialistLocation,
      etaMinutes,
      travelDistanceKm,
      startNewRequest,
      updateActiveStatus,
      cancelActiveJob,
      completeActiveJob,
      clearActiveJob
    }}>
      {children}
    </ActiveJobContext.Provider>
  );
}

export function useActiveJob() {
  const context = useContext(ActiveJobContext);
  if (!context) throw new Error('useActiveJob must be used within ActiveJobProvider');
  return context;
}
`);

// 4. Custom Hooks
write('src/hooks/useAuth.js', `
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
`);

write('src/hooks/useGeolocation.js', `
import { useState, useEffect, useCallback } from 'react';

// Default highway landmark coordinates (NH-16 Corridor, Visakhapatnam)
const DEFAULT_COORDS = {
  latitude: 17.6868,
  longitude: 83.2185,
  accuracy: 12,
  address: 'NH-16 Highway, Anandapuram Corridor, Visakhapatnam, AP'
};

export function useGeolocation() {
  const [location, setLocation] = useState(DEFAULT_COORDS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
          address: \`GPS Point (\${position.coords.latitude.toFixed(4)}, \${position.coords.longitude.toFixed(4)})\`
        });
        setIsLoading(false);
        setError(null);
      },
      (err) => {
        console.warn('Geolocation failed or denied, using simulated highway location:', err.message);
        setLocation(DEFAULT_COORDS);
        setIsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  const setManualLocation = useCallback((lat, lng, address) => {
    setLocation({
      latitude: lat,
      longitude: lng,
      accuracy: 8,
      address: address || \`Location (\${lat.toFixed(4)}, \${lng.toFixed(4)})\`
    });
  }, []);

  return {
    location,
    isLoading,
    error,
    fetchCurrentLocation,
    setManualLocation
  };
}
`);

write('src/hooks/useAssistanceProgression.js', `
import { useState, useEffect } from 'react';

export function useAssistanceProgression(status) {
  const steps = [
    { key: 'REQUESTED', label: 'Requested', desc: 'Assistance request logged' },
    { key: 'SEARCHING', label: 'Searching', desc: 'Scanning nearest specialists' },
    { key: 'PROVIDER_FOUND', label: 'Specialist Found', desc: 'Verified technician matched' },
    { key: 'ACCEPTED', label: 'Accepted', desc: 'Specialist accepted job' },
    { key: 'TRAVELLING', label: 'En Route', desc: 'Mobile unit travelling to you' },
    { key: 'ARRIVED', label: 'Arrived', desc: 'Specialist arrived on site' },
    { key: 'IN_SERVICE', label: 'In Service', desc: 'Repairs / Diagnostic in progress' },
    { key: 'COMPLETED', label: 'Completed', desc: 'Back on the road' }
  ];

  const currentIndex = steps.findIndex(s => s.key === status);

  return {
    steps,
    currentStepIndex: currentIndex >= 0 ? currentIndex : 0,
    isCompleted: status === 'COMPLETED',
    isCancelled: status === 'CANCELLED'
  };
}
`);

console.log('Context and hooks generated successfully!');
