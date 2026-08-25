import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MapPin, Locate } from 'lucide-react';

export function LocationPickerMap({
  location = { latitude: 17.6868, longitude: 83.2185 },
  onLocationSelect,
  className = 'h-64 w-full rounded-2xl overflow-hidden'
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [location.latitude, location.longitude],
        zoom: 14,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      const pinIcon = L.divIcon({
        className: 'custom-picker-pin',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-8 h-8 rounded-full bg-safety-500/20 border border-safety-500 animate-ping absolute"></div>
            <div class="w-6 h-6 rounded-full bg-safety-500 text-road-950 flex items-center justify-center font-bold text-xs shadow-glow-amber border-2 border-road-950">
              📍
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      markerRef.current = L.marker([location.latitude, location.longitude], {
        icon: pinIcon,
        draggable: true
      }).addTo(map);

      markerRef.current.on('dragend', (e) => {
        const latLng = e.target.getLatLng();
        if (onLocationSelect) {
          onLocationSelect(latLng.lat, latLng.lng);
        }
      });

      map.on('click', (e) => {
        if (markerRef.current) {
          markerRef.current.setLatLng(e.latlng);
        }
        if (onLocationSelect) {
          onLocationSelect(e.latlng.lat, e.latlng.lng);
        }
      });

      mapInstanceRef.current = map;
    } else {
      if (markerRef.current) {
        markerRef.current.setLatLng([location.latitude, location.longitude]);
      }
      mapInstanceRef.current.setView([location.latitude, location.longitude]);
    }
  }, [location.latitude, location.longitude]);

  return (
    <div className={`relative border border-slate-800 bg-road-950 ${className}`}>
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      <div className="absolute top-3 left-3 z-10 bg-road-900/90 border border-slate-800 rounded-xl px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md flex items-center gap-1.5 shadow-md">
        <MapPin className="w-3.5 h-3.5 text-safety-400" />
        <span>Click anywhere on map or drag pin to adjust</span>
      </div>
    </div>
  );
}
