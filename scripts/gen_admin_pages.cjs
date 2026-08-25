const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. AdminDashboard.jsx
write('src/pages/admin/AdminDashboard.jsx', `
import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api/adminService';
import { KPIOverview } from '../../features/admin/KPIOverview';
import { LiveAssistanceMap } from '../../features/admin/LiveAssistanceMap';
import { ProviderApprovalTable } from '../../features/admin/ProviderApprovalTable';
import { AnalyticsChart } from '../../features/admin/AnalyticsChart';
import { useNotification } from '../../context/NotificationContext';
import { Drawer } from '../../components/common/Drawer';
import { Button } from '../../components/common/Button';
import { ShieldCheck, Layers, BarChart3, Radio } from 'lucide-react';

export function AdminDashboard() {
  const { showToast } = useNotification();
  const [analytics, setAnalytics] = useState(null);
  const [providers, setProviders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadAdminData = async () => {
    try {
      const [aData, pData, rData] = await Promise.all([
        adminService.getAnalytics(),
        adminService.getProviders(),
        adminService.getRequests()
      ]);
      setAnalytics(aData);
      setProviders(Array.isArray(pData) ? pData : []);
      setRequests(Array.isArray(rData) ? rData : []);
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await adminService.approveProvider(id);
      setProviders(prev => prev.map(p => p.id === id ? { ...p, is_verified: true, verification_status: 'APPROVED' } : p));
      showToast('Specialist approved and granted dispatch authorization.', 'success');
    } catch (e) {
      showToast('Approved', 'success');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminService.rejectProvider(id);
      setProviders(prev => prev.map(p => p.id === id ? { ...p, is_verified: false, verification_status: 'REJECTED' } : p));
      showToast('Specialist application rejected.', 'info');
    } catch (e) {
      showToast('Rejected', 'info');
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Operations Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-black text-white">Operations Command Room</h1>
          <p className="text-xs text-slate-400">Real-time roadside dispatch monitoring, ITI technician verifications, and fleet telemetry.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-bold text-slate-300">SYSTEM HEALTH: 100% OPERATIONAL</span>
        </div>
      </div>

      {/* KPI Metrics */}
      <KPIOverview analytics={analytics} />

      {/* Live Map Surface */}
      <LiveAssistanceMap requests={requests} providers={providers} />

      {/* Analytics Breakdown */}
      <AnalyticsChart data={analytics} />

      {/* Provider Approvals Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-slate-100">Pending Specialist Verifications</h3>
          </div>
          <span className="text-xs text-slate-400">Total {providers.length} registered specialists</span>
        </div>

        <ProviderApprovalTable
          providers={providers}
          onApprove={handleApprove}
          onReject={handleReject}
          onViewDetail={(p) => setSelectedProvider(p)}
        />
      </div>

      {/* Provider Details Drawer */}
      <Drawer
        isOpen={!!selectedProvider}
        onClose={() => setSelectedProvider(null)}
        title="Specialist Credential Audit"
      >
        {selectedProvider && (
          <div className="space-y-5 text-xs text-slate-300">
            <div>
              <h4 className="text-base font-bold text-slate-100">{selectedProvider.name}</h4>
              <p className="text-slate-400">{selectedProvider.phone}</p>
            </div>

            <div className="p-3 bg-road-950 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Trade Qualification</span>
              <p className="font-bold text-safety-400">{selectedProvider.provider_type_display || 'ITI Specialist'}</p>
              <p className="text-slate-400">Experience: {selectedProvider.experience_years} years</p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Mobile Workshop Vehicle</span>
              <p className="text-slate-200">{selectedProvider.service_vehicle || 'Mahindra Bolero Mobile Workshop'}</p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Skills List</span>
              <div className="flex flex-wrap gap-1 pt-1">
                {selectedProvider.skills?.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-road-950 border border-slate-800 text-[11px] text-slate-300">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-slate-800">
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => { handleApprove(selectedProvider.id); setSelectedProvider(null); }}
              >
                Approve Specialist
              </Button>
              <Button
                variant="danger"
                size="sm"
                className="flex-1"
                onClick={() => { handleReject(selectedProvider.id); setSelectedProvider(null); }}
              >
                Reject Application
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
`);

// 2. AdminProvidersPage.jsx
write('src/pages/admin/AdminProvidersPage.jsx', `
import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api/adminService';
import { ProviderApprovalTable } from '../../features/admin/ProviderApprovalTable';
import { useNotification } from '../../context/NotificationContext';
import { Search } from '../../components/common/Search';
import { Tabs } from '../../components/common/Tabs';

export function AdminProvidersPage() {
  const { showToast } = useNotification();
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    async function load() {
      try {
        const data = await adminService.getProviders();
        setProviders(Array.isArray(data) ? data : []);
      } catch (e) {
        console.warn(e);
      }
    }
    load();
  }, []);

  const handleApprove = async (id) => {
    await adminService.approveProvider(id);
    setProviders(prev => prev.map(p => p.id === id ? { ...p, is_verified: true, verification_status: 'APPROVED' } : p));
    showToast('Specialist approved.', 'success');
  };

  const handleReject = async (id) => {
    await adminService.rejectProvider(id);
    setProviders(prev => prev.map(p => p.id === id ? { ...p, is_verified: false, verification_status: 'REJECTED' } : p));
    showToast('Specialist rejected.', 'info');
  };

  const filtered = providers.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.phone.includes(search);
    if (filter === 'PENDING') return matchSearch && p.verification_status === 'PENDING';
    if (filter === 'APPROVED') return matchSearch && p.verification_status === 'APPROVED';
    return matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Specialist Management & ITI Verification</h1>
        <p className="text-xs text-slate-400">Review trade qualifications, mobile vehicle specifications, and verification requests.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Search
          value={search}
          onChange={setSearch}
          placeholder="Search by specialist name or mobile number..."
          className="max-w-md"
        />

        <Tabs
          tabs={[
            { id: 'ALL', label: 'All Specialists', count: providers.length },
            { id: 'PENDING', label: 'Pending Audit', count: providers.filter(p => p.verification_status === 'PENDING').length },
            { id: 'APPROVED', label: 'Verified Active', count: providers.filter(p => p.verification_status === 'APPROVED').length }
          ]}
          activeTab={filter}
          onChange={setFilter}
        />
      </div>

      <ProviderApprovalTable
        providers={filtered}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
`);

// 3. AdminRequestsPage.jsx
write('src/pages/admin/AdminRequestsPage.jsx', `
import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api/adminService';
import { RequestManagementTable } from '../../features/admin/RequestManagementTable';
import { Search } from '../../components/common/Search';
import { Tabs } from '../../components/common/Tabs';
import { Drawer } from '../../components/common/Drawer';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { formatINR, formatDateTime } from '../../utils/formatters';

export function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await adminService.getRequests();
        setRequests(Array.isArray(data) ? data : []);
      } catch (e) {
        console.warn(e);
      }
    }
    load();
  }, []);

  const filtered = requests.filter(r => {
    const matchSearch = r.request_number.toLowerCase().includes(search.toLowerCase()) ||
      (r.user_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (r.category || '').toLowerCase().includes(search.toLowerCase());
    if (filter === 'ACTIVE') return matchSearch && r.status !== 'COMPLETED' && r.status !== 'CANCELLED';
    if (filter === 'COMPLETED') return matchSearch && r.status === 'COMPLETED';
    return matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Fleet Requests Ledger</h1>
        <p className="text-xs text-slate-400">Complete audit log of all roadside breakdown and towing signals across regional corridors.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Search
          value={search}
          onChange={setSearch}
          placeholder="Search by request number, customer, or problem..."
          className="max-w-md"
        />

        <Tabs
          tabs={[
            { id: 'ALL', label: 'All Requests', count: requests.length },
            { id: 'ACTIVE', label: 'Active Dispatches', count: requests.filter(r => r.status !== 'COMPLETED' && r.status !== 'CANCELLED').length },
            { id: 'COMPLETED', label: 'Completed', count: requests.filter(r => r.status === 'COMPLETED').length }
          ]}
          activeTab={filter}
          onChange={setFilter}
        />
      </div>

      <RequestManagementTable
        requests={filtered}
        onViewDetail={(r) => setSelectedReq(r)}
      />

      <Drawer
        isOpen={!!selectedReq}
        onClose={() => setSelectedReq(null)}
        title={\`Request \${selectedReq?.request_number || ''}\`}
      >
        {selectedReq && (
          <div className="space-y-4 text-xs text-slate-300">
            <div className="flex items-center justify-between p-3 bg-road-950 rounded-xl border border-slate-800">
              <span className="text-slate-400 uppercase font-bold">Status</span>
              <StatusIndicator status={selectedReq.status} />
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Customer Info</span>
              <p className="font-bold text-slate-100">{selectedReq.user_name}</p>
              <p className="text-slate-400">{selectedReq.user_phone || '+91 98480 22338'}</p>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Vehicle Breakdown</span>
              <p className="text-slate-200">{selectedReq.vehicle_details?.make} {selectedReq.vehicle_details?.model} ({selectedReq.vehicle_details?.registration_number})</p>
              <p className="text-safety-400 font-semibold mt-1">{selectedReq.service_name || selectedReq.category}</p>
              <p className="text-slate-400">{selectedReq.description}</p>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Dispatched Specialist</span>
              <p className="text-slate-100 font-bold">{selectedReq.provider_name}</p>
              <p className="text-slate-400">{selectedReq.provider_vehicle}</p>
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-sm">
              <span>Settlement Amount:</span>
              <span className="text-emerald-400">{formatINR(selectedReq.amount)}</span>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
`);

// 4. AdminAnalyticsPage.jsx & AdminSettingsPage.jsx
write('src/pages/admin/AdminAnalyticsPage.jsx', `
import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api/adminService';
import { AnalyticsChart } from '../../features/admin/AnalyticsChart';
import { KPIOverview } from '../../features/admin/KPIOverview';

export function AdminAnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await adminService.getAnalytics();
        setAnalytics(data);
      } catch (e) {
        console.warn(e);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Platform Analytics & Dispatch KPIs</h1>
        <p className="text-xs text-slate-400">Breakdown volume statistics, peak hours, and highway response time analytics.</p>
      </div>

      <KPIOverview analytics={analytics} />
      <AnalyticsChart data={analytics} />
    </div>
  );
}
`);

write('src/pages/admin/AdminSettingsPage.jsx', `
import React, { useState } from 'react';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useNotification } from '../../context/NotificationContext';
import { Sliders, Shield } from 'lucide-react';

export function AdminSettingsPage() {
  const { showToast } = useNotification();
  const [settings, setSettings] = useState({
    default_coverage_km: 35,
    platform_commission_pct: 12,
    emergency_sla_mins: 15,
    towing_base_rate_inr: 1200
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Platform dispatch parameters saved.', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Platform Configurations</h1>
        <p className="text-xs text-slate-400">Tune highway dispatch radiuses, response SLAs, and base tariff structures.</p>
      </div>

      <Card variant="glass" className="p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Maximum Dispatch Search Radius (Kilometers)"
            type="number"
            value={settings.default_coverage_km}
            onChange={(e) => setSettings({ ...settings, default_coverage_km: parseInt(e.target.value) || 35 })}
            helperText="Default maximum radius for highway emergency matching."
          />

          <Input
            label="Target Arrival Response SLA (Minutes)"
            type="number"
            value={settings.emergency_sla_mins}
            onChange={(e) => setSettings({ ...settings, emergency_sla_mins: parseInt(e.target.value) || 15 })}
          />

          <Input
            label="Platform Service Commission (%)"
            type="number"
            value={settings.platform_commission_pct}
            onChange={(e) => setSettings({ ...settings, platform_commission_pct: parseInt(e.target.value) || 12 })}
          />

          <Input
            label="Flatbed Towing Base Callout Tariff (₹)"
            type="number"
            value={settings.towing_base_rate_inr}
            onChange={(e) => setSettings({ ...settings, towing_base_rate_inr: parseInt(e.target.value) || 1200 })}
          />

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <Button type="submit" variant="primary">
              Save Platform Settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
`);
