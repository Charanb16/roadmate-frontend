import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Radio, ShieldCheck, MapPin } from 'lucide-react';

export function LiveAssistanceMap({ requests = [], providers = [] }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [17.72, 83.28],
        zoom: 12,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Add Specialist Fleet markers
      providers.forEach((p) => {
        const markerIcon = L.divIcon({
          className: 'admin-fleet-marker',
          html: `
            <div class="p-1 rounded-lg bg-cyan-500 text-road-950 text-[10px] font-bold shadow-glow-cyan border border-road-950">
              🛠️ ${p.name.split(' ')[0]}
            </div>
          `,
          iconSize: [60, 24],
          iconAnchor: [30, 12]
        });

        L.marker([p.latitude || 17.72, p.longitude || 83.30], { icon: markerIcon })
          .addTo(map)
          .bindPopup(`<b>${p.name}</b><br>${p.provider_type_display || 'Specialist'}<br>Status: ${p.availability_status}`);
      });

      // Add Breakdown Request markers
      requests.forEach((r) => {
        const reqIcon = L.divIcon({
          className: 'admin-req-marker',
          html: `
            <div class="p-1 rounded-lg bg-rose-500 text-white text-[10px] font-bold shadow-glow-rose border border-road-950 animate-pulse">
              🚨 ${r.category || 'Breakdown'}
            </div>
          `,
          iconSize: [60, 24],
          iconAnchor: [30, 12]
        });

        L.marker([r.latitude || 17.6868, r.longitude || 83.2185], { icon: reqIcon })
          .addTo(map)
          .bindPopup(`<b>${r.request_number}</b><br>${r.service_name || r.category}<br>Customer: ${r.user_name}`);
      });

      mapInstanceRef.current = map;
    }
  }, [requests, providers]);

  return (
    <Card variant="default" className="p-0 overflow-hidden relative">
      <div className="p-4 border-b border-slate-800 bg-road-900/90 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-rose-500 animate-ping" />
          <h3 className="text-sm font-bold text-slate-100">Live Regional Fleet & Breakdown Map</h3>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400" /> {providers.length} Fleet Units
          </span>
          <span className="flex items-center gap-1.5 text-rose-400">
            <span className="w-2 h-2 rounded-full bg-rose-400" /> {requests.length} Incident Signals
          </span>
        </div>
      </div>
      <div ref={mapContainerRef} className="h-80 w-full z-0" />
    </Card>
  );
}
