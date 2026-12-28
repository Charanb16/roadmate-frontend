import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { assistanceService } from '../services/api/assistanceService';
import { DEMO_MODE } from '../services/api/client';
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

  // Live mode: the server is the source of truth, so poll it.
  useEffect(() => {
    if (DEMO_MODE || !activeRequest?.id || ['COMPLETED', 'CANCELLED'].includes(activeRequest.status)) return;
    const timer = setInterval(async () => {
      try {
        setActiveRequest(await assistanceService.getRequest(activeRequest.id));
      } catch (e) {
        if (e.response?.status === 404) setActiveRequest(null);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [activeRequest?.id, activeRequest?.status]);

  // Simulated GPS Movement & Step Progression Loop
  useEffect(() => {
    if (!DEMO_MODE || !activeRequest || activeRequest.status === 'COMPLETED' || activeRequest.status === 'CANCELLED') {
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
    } catch (e) {
      showToast('Could not cancel. Please try again.', 'error');
      return;
    }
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
