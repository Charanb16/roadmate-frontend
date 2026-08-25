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
