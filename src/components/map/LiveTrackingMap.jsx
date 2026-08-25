import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { formatDistance, formatETA } from '../../utils/formatters';
import { Navigation, Phone, ShieldCheck, Wrench } from 'lucide-react';

export function LiveTrackingMap({
  commuterLocation = { lat: 17.6868, lng: 83.2185 },
  specialistLocation = { lat: 17.7215, lng: 83.2985 },
  status = 'TRAVELLING',
  etaMinutes = 14,
  distanceKm = 4.2,
  providerName = 'Rajesh Kumar',
  className = 'h-96 w-full rounded-2xl overflow-hidden'
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const commuterMarkerRef = useRef(null);
  const providerMarkerRef = useRef(null);
  const polylineRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [
          (commuterLocation.lat + specialistLocation.lat) / 2,
          (commuterLocation.lng + specialistLocation.lng) / 2
        ],
        zoom: 13,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Custom pulsing Commuter Icon
      const commuterIcon = L.divIcon({
        className: 'custom-commuter-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-500 animate-ping absolute"></div>
            <div class="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-glow-rose font-bold text-xs border-2 border-road-950">
              SOS
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      // Custom Specialist Vehicle Icon
      const providerIcon = L.divIcon({
        className: 'custom-provider-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-9 h-9 rounded-xl bg-amber-500 text-road-950 flex items-center justify-center shadow-glow-amber font-bold text-xs border-2 border-road-950 transform rotate-45">
              <span class="transform -rotate-45 font-mono text-[10px]">VAN</span>
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      commuterMarkerRef.current = L.marker([commuterLocation.lat, commuterLocation.lng], { icon: commuterIcon })
        .addTo(map)
        .bindPopup('<b style="color:#F43F5E">Your Breakdown Location</b><br>NH-16 Highway Corridor');

      providerMarkerRef.current = L.marker([specialistLocation.lat, specialistLocation.lng], { icon: providerIcon })
        .addTo(map)
        .bindPopup(`<b>${providerName}</b><br>En route in Mobile Workshop`);

      // Polyline connecting route
      polylineRef.current = L.polyline(
        [
          [commuterLocation.lat, commuterLocation.lng],
          [(commuterLocation.lat + specialistLocation.lat) / 2 + 0.005, (commuterLocation.lng + specialistLocation.lng) / 2 - 0.008],
          [specialistLocation.lat, specialistLocation.lng]
        ],
        { color: '#F59E0B', weight: 4, opacity: 0.85, dashArray: '8, 8' }
      ).addTo(map);

      mapInstanceRef.current = map;
    } else {
      // Update dynamic provider marker position
      if (providerMarkerRef.current) {
        providerMarkerRef.current.setLatLng([specialistLocation.lat, specialistLocation.lng]);
      }
      if (polylineRef.current) {
        polylineRef.current.setLatLngs([
          [commuterLocation.lat, commuterLocation.lng],
          [(commuterLocation.lat + specialistLocation.lat) / 2 + 0.005, (commuterLocation.lng + specialistLocation.lng) / 2 - 0.008],
          [specialistLocation.lat, specialistLocation.lng]
        ]);
      }
    }
  }, [commuterLocation, specialistLocation, providerName]);

  return (
    <div className={`relative border border-slate-800 bg-road-950 ${className}`}>
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Status & Telemetry HUD Overlay */}
      <div className="absolute top-4 left-4 z-10 bg-road-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Navigation className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-100 uppercase tracking-wider">{status}</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <p className="text-xs text-slate-400">
            ETA: <span className="text-safety-400 font-bold text-sm">{formatETA(etaMinutes)}</span> ({formatDistance(distanceKm)})
          </p>
        </div>
      </div>

      {/* Specialist Quick Badge */}
      <div className="absolute bottom-4 left-4 z-10 bg-road-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-3 py-2 flex items-center gap-2 text-xs text-slate-200 shadow-xl">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>Specialist: <b>{providerName}</b></span>
      </div>
    </div>
  );
}
