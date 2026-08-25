const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. MapContainer.jsx
write('src/components/map/MapContainer.jsx', `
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
    <div className={\`relative border border-slate-800 bg-road-950 \${className}\`}>
      <div ref={containerRef} className="w-full h-full z-0" />
      {children}
    </div>
  );
}
`);

// 2. LiveTrackingMap.jsx
write('src/components/map/LiveTrackingMap.jsx', `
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
        html: \`
          <div class="relative flex items-center justify-center">
            <div class="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-500 animate-ping absolute"></div>
            <div class="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-glow-rose font-bold text-xs border-2 border-road-950">
              SOS
            </div>
          </div>
        \`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      // Custom Specialist Vehicle Icon
      const providerIcon = L.divIcon({
        className: 'custom-provider-marker',
        html: \`
          <div class="relative flex items-center justify-center">
            <div class="w-9 h-9 rounded-xl bg-amber-500 text-road-950 flex items-center justify-center shadow-glow-amber font-bold text-xs border-2 border-road-950 transform rotate-45">
              <span class="transform -rotate-45 font-mono text-[10px]">VAN</span>
            </div>
          </div>
        \`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      commuterMarkerRef.current = L.marker([commuterLocation.lat, commuterLocation.lng], { icon: commuterIcon })
        .addTo(map)
        .bindPopup('<b style="color:#F43F5E">Your Breakdown Location</b><br>NH-16 Highway Corridor');

      providerMarkerRef.current = L.marker([specialistLocation.lat, specialistLocation.lng], { icon: providerIcon })
        .addTo(map)
        .bindPopup(\`<b>\${providerName}</b><br>En route in Mobile Workshop\`);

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
    <div className={\`relative border border-slate-800 bg-road-950 \${className}\`}>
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
`);

// 3. LocationPickerMap.jsx
write('src/components/map/LocationPickerMap.jsx', `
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
        html: \`
          <div class="relative flex items-center justify-center">
            <div class="w-8 h-8 rounded-full bg-safety-500/20 border border-safety-500 animate-ping absolute"></div>
            <div class="w-6 h-6 rounded-full bg-safety-500 text-road-950 flex items-center justify-center font-bold text-xs shadow-glow-amber border-2 border-road-950">
              📍
            </div>
          </div>
        \`,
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
    <div className={\`relative border border-slate-800 bg-road-950 \${className}\`}>
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      <div className="absolute top-3 left-3 z-10 bg-road-900/90 border border-slate-800 rounded-xl px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md flex items-center gap-1.5 shadow-md">
        <MapPin className="w-3.5 h-3.5 text-safety-400" />
        <span>Click anywhere on map or drag pin to adjust</span>
      </div>
    </div>
  );
}
`);

// 4. RoadNetworkVisualizer.jsx (Hero Automotive Showcase)
write('src/components/map/RoadNetworkVisualizer.jsx', `
import React, { useState, useEffect } from 'react';
import { Wrench, ShieldCheck, Zap, Radio, PhoneCall, CheckCircle2 } from 'lucide-react';

export function RoadNetworkVisualizer() {
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nodes = [
    { id: 'highway_corridor', name: 'NH-16 Highway, Toll Sector 4', lat: '17.72° N', lng: '83.30° E', status: 'Specialist En Route', eta: '12 min', type: 'emergency' },
    { id: 'city_junction', name: 'Tech Park Expressway Gate 2', lat: '17.69° N', lng: '83.22° E', status: 'Battery Jumpstarted', eta: 'Completed', type: 'success' },
    { id: 'remote_road', name: 'Coastal Valley Ghat Road KM 18', lat: '17.79° N', lng: '83.35° E', status: 'Flatbed Towing Assigned', eta: '18 min', type: 'progress' },
    { id: 'ev_hub', name: 'Outer Ring Road Charging Node', lat: '17.65° N', lng: '83.18° E', status: 'EV Mobile Boost Active', eta: '8 min', type: 'telemetry' }
  ];

  return (
    <div className="relative w-full h-[420px] rounded-3xl bg-gradient-to-b from-road-900/90 to-road-950/90 border border-slate-800 p-6 overflow-hidden shadow-2xl">
      {/* Grid overlay & Highway lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B15_1px,transparent_1px),linear-gradient(to_bottom,#1E293B15_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Curved SVG Road Arteries */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none" viewBox="0 0 800 420">
        <path d="M 50 350 Q 250 80 450 220 T 750 120" fill="none" stroke="#334155" strokeWidth="6" />
        <path d="M 50 350 Q 250 80 450 220 T 750 120" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="10 10" className="animate-pulse" />
        
        <path d="M 120 50 Q 300 320 680 340" fill="none" stroke="#1E293B" strokeWidth="4" />
        <path d="M 120 50 Q 300 320 680 340" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="6 6" />
      </svg>

      {/* Floating Radar Scanner Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-safety-500/20 pointer-events-none flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-safety-500/30" />
        <div className="w-24 h-24 rounded-full bg-safety-500/5 animate-radar-ping" />
        <div className="absolute inset-0 rounded-full border-t border-safety-500/40 animate-radar" />
      </div>

      {/* Active Dispatch Cards */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-road-900/90 border border-slate-700/80 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono font-bold text-slate-200">LIVE FLEET DISPATCH MATRIX</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>NH-16 & REGIONAL HIGHWAYS</span>
          </div>
        </div>

        {/* Live Dispatched Case Spotlight */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
          {nodes.map((node, i) => {
            const isSelected = i === pulseIndex;
            return (
              <div
                key={node.id}
                onClick={() => setPulseIndex(i)}
                className={\`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md \${
                  isSelected
                    ? 'bg-road-850/95 border-safety-500/60 shadow-glow-amber scale-[1.02]'
                    : 'bg-road-900/70 border-slate-800/80 hover:border-slate-700'
                }\`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                    {node.type === 'emergency' && <Wrench className="w-3.5 h-3.5 text-safety-400" />}
                    {node.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {node.type === 'progress' && <Radio className="w-3.5 h-3.5 text-amber-400" />}
                    {node.type === 'telemetry' && <Zap className="w-3.5 h-3.5 text-cyan-400" />}
                    {node.name}
                  </span>
                  <span className={\`text-[10px] font-bold px-2 py-0.5 rounded-full \${
                    node.type === 'success' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-safety-500/20 text-safety-300'
                  }\`}>
                    {node.eta}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">{node.lat}, {node.lng}</span>
                  <span className="text-slate-300 font-medium">{node.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
`);
