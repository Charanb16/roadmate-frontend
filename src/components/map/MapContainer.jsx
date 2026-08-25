import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export function MapContainer({
  center = [17.6868, 83.2185],
  zoom = 13,
  className = 'h-64 w-full rounded-2xl overflow-hidden',
  children,
  onMapReady
}) {
  const mapRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!mapRef.current) {
      const map = L.map(containerRef.current, {
        center,
        zoom,
        zoomControl: false,
        attributionControl: false
      });

      // Add CartoDB Dark Matter dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapRef.current = map;
      if (onMapReady) onMapReady(map);
    } else {
      mapRef.current.setView(center, zoom);
    }

    return () => {
      // Map cleanup on unmount if needed
    };
  }, [center[0], center[1], zoom]);

  return (
    <div className={`relative border border-slate-800 bg-road-950 ${className}`}>
      <div ref={containerRef} className="w-full h-full z-0" />
      {children}
    </div>
  );
}
