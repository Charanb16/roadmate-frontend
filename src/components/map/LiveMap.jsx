import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const pin = (color, label) =>
  L.divIcon({
    className: '',
    html: `<div style="width:26px;height:26px;border-radius:50%;background:${color};border:2px solid #fff;display:flex;align-items:center;justify-content:center;font:700 12px sans-serif;color:#0b0f19">${label}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
  });

export function LiveMap({ customer, mechanic, className = 'h-64 w-full rounded-2xl overflow-hidden' }) {
  const box = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const framed = useRef(false);

  useEffect(() => {
    map.current = L.map(box.current, { center: [customer.latitude, customer.longitude], zoom: 15 });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
      attribution: '© OpenStreetMap contributors © CARTO'
    }).addTo(map.current);
    L.marker([customer.latitude, customer.longitude], { icon: pin('#f59e0b', 'You') }).addTo(map.current);
    return () => {
      map.current.remove();
      map.current = null;
      marker.current = null;
      framed.current = false;
    };
  }, [customer.latitude, customer.longitude]);

  useEffect(() => {
    if (!map.current || !mechanic) return;
    const spot = [mechanic.latitude, mechanic.longitude];
    if (marker.current) marker.current.setLatLng(spot);
    else marker.current = L.marker(spot, { icon: pin('#22d3ee', 'M') }).addTo(map.current);
    if (!framed.current) {
      map.current.fitBounds([spot, [customer.latitude, customer.longitude]], { padding: [40, 40], maxZoom: 16 });
      framed.current = true;
    }
  }, [mechanic?.latitude, mechanic?.longitude, customer.latitude, customer.longitude]);

  return (
    <div className={`relative z-0 border border-slate-800 bg-road-950 ${className}`}>
      <div ref={box} />
    </div>
  );
}
