const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. LiveAssistanceMap.jsx
write('src/features/admin/LiveAssistanceMap.jsx', `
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
          html: \`
            <div class="p-1 rounded-lg bg-cyan-500 text-road-950 text-[10px] font-bold shadow-glow-cyan border border-road-950">
              🛠️ \${p.name.split(' ')[0]}
            </div>
          \`,
          iconSize: [60, 24],
          iconAnchor: [30, 12]
        });

        L.marker([p.latitude || 17.72, p.longitude || 83.30], { icon: markerIcon })
          .addTo(map)
          .bindPopup(\`<b>\${p.name}</b><br>\${p.provider_type_display || 'Specialist'}<br>Status: \${p.availability_status}\`);
      });

      // Add Breakdown Request markers
      requests.forEach((r) => {
        const reqIcon = L.divIcon({
          className: 'admin-req-marker',
          html: \`
            <div class="p-1 rounded-lg bg-rose-500 text-white text-[10px] font-bold shadow-glow-rose border border-road-950 animate-pulse">
              🚨 \${r.category || 'Breakdown'}
            </div>
          \`,
          iconSize: [60, 24],
          iconAnchor: [30, 12]
        });

        L.marker([r.latitude || 17.6868, r.longitude || 83.2185], { icon: reqIcon })
          .addTo(map)
          .bindPopup(\`<b>\${r.request_number}</b><br>\${r.service_name || r.category}<br>Customer: \${r.user_name}\`);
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
`);

// 2. ProviderApprovalTable.jsx
write('src/features/admin/ProviderApprovalTable.jsx', `
import React from 'react';
import { Table } from '../../components/common/Table';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Avatar } from '../../components/common/Avatar';
import { ShieldCheck, Check, X, Eye } from 'lucide-react';

export function ProviderApprovalTable({ providers = [], onApprove, onReject, onViewDetail }) {
  const columns = [
    {
      header: 'Specialist',
      render: (p) => (
        <div className="flex items-center gap-3">
          <Avatar src={p.avatar} name={p.name} size="sm" isVerified={p.is_verified} />
          <div>
            <div className="font-bold text-slate-100">{p.name}</div>
            <div className="text-[11px] text-slate-400">{p.phone}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Qualification Type',
      render: (p) => (
        <div>
          <span className="text-xs font-semibold text-slate-200 block">
            {p.provider_type === 'ITI_GRADUATE' ? 'ITI Graduate MMV' : 'Field-Tested Specialist'}
          </span>
          <span className="text-[11px] text-slate-400">{p.experience_years} years exp</span>
        </div>
      )
    },
    {
      header: 'Verification Status',
      render: (p) => (
        <Badge
          variant={
            p.verification_status === 'APPROVED' ? 'verified' :
            p.verification_status === 'REJECTED' ? 'rose' : 'amber'
          }
        >
          {p.verification_status || 'PENDING'}
        </Badge>
      )
    },
    {
      header: 'Rating & Jobs',
      render: (p) => (
        <span className="text-xs text-slate-300">
          <b>{p.rating} ★</b> ({p.completed_jobs || 0} jobs)
        </span>
      )
    },
    {
      header: 'Actions',
      render: (p) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetail && onViewDetail(p)}
            title="View Details"
          >
            <Eye className="w-4 h-4 text-slate-400" />
          </Button>
          {p.verification_status !== 'APPROVED' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onApprove(p.id)}
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Approve
            </Button>
          )}
          {p.verification_status !== 'REJECTED' && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => onReject(p.id)}
              leftIcon={<X className="w-3.5 h-3.5" />}
            >
              Reject
            </Button>
          )}
        </div>
      )
    }
  ];

  return <Table columns={columns} data={providers} emptyMessage="No specialists pending review." />;
}
`);

// 3. RequestManagementTable.jsx
write('src/features/admin/RequestManagementTable.jsx', `
import React from 'react';
import { Table } from '../../components/common/Table';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { Button } from '../../components/common/Button';
import { formatINR, formatDateTime, formatRegNumber } from '../../utils/formatters';
import { Eye, MapPin } from 'lucide-react';

export function RequestManagementTable({ requests = [], onViewDetail }) {
  const columns = [
    {
      header: 'Request #',
      render: (r) => (
        <span className="font-mono text-xs font-bold text-safety-400 bg-road-950 px-2 py-1 rounded border border-slate-800">
          {r.request_number}
        </span>
      )
    },
    {
      header: 'Customer & Vehicle',
      render: (r) => (
        <div>
          <div className="font-bold text-slate-100 text-xs">{r.user_name || 'Customer'}</div>
          <div className="text-[11px] text-slate-400">
            {r.vehicle_details?.make} {r.vehicle_details?.model} ({formatRegNumber(r.vehicle_details?.registration_number)})
          </div>
        </div>
      )
    },
    {
      header: 'Problem & Location',
      render: (r) => (
        <div className="max-w-xs">
          <div className="font-semibold text-slate-200 text-xs truncate">{r.service_name || r.category}</div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-safety-400 shrink-0" />
            <span className="truncate">{r.address}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Specialist',
      render: (r) => (
        <span className="text-xs text-slate-300 font-medium">
          {r.provider_name || 'Unassigned'}
        </span>
      )
    },
    {
      header: 'Status',
      render: (r) => <StatusIndicator status={r.status} />
    },
    {
      header: 'Fee',
      render: (r) => <span className="text-xs font-bold text-slate-200">{formatINR(r.amount)}</span>
    },
    {
      header: 'Timestamp',
      render: (r) => <span className="text-[11px] text-slate-400">{formatDateTime(r.created_at)}</span>
    },
    {
      header: 'Action',
      render: (r) => (
        <Button variant="ghost" size="sm" onClick={() => onViewDetail && onViewDetail(r)}>
          <Eye className="w-4 h-4 text-slate-400" />
        </Button>
      )
    }
  ];

  return <Table columns={columns} data={requests} emptyMessage="No assistance requests recorded." />;
}
`);

// 4. AnalyticsChart.jsx
write('src/features/admin/AnalyticsChart.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

export function AnalyticsChart({ data }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Dispatch Trends */}
      <Card variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-safety-400" />
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Weekly Breakdown Volume</h4>
          </div>
          <span className="text-xs text-slate-400">Total 464 Requests</span>
        </div>

        <div className="space-y-3 pt-2">
          {data.requests_trend?.map((item) => (
            <div key={item.day} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-300">{item.day}</span>
                <span className="text-slate-400 font-mono">{item.completed}/{item.count} completed</span>
              </div>
              <div className="w-full bg-road-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-safety-500 to-amber-400 h-full rounded-full"
                  style={{ width: \`\${(item.count / 100) * 100}%\` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Breakdown Problem Categories */}
      <Card variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PieChart className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Assistance Request Categories</h4>
          </div>
          <span className="text-xs text-slate-400">Distribution %</span>
        </div>

        <div className="space-y-3 pt-2">
          {data.breakdown_by_category?.map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">{item.name}</span>
                <span className="text-safety-400 font-bold">{item.value}%</span>
              </div>
              <div className="w-full bg-road-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div
                  className="bg-cyan-500 h-full rounded-full"
                  style={{ width: \`\${item.value * 2}%\` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
`);
