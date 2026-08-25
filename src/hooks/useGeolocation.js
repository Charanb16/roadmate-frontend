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
          address: `GPS Point (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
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
      address: address || `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`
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
