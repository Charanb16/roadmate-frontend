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
        title={`Request ${selectedReq?.request_number || ''}`}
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
