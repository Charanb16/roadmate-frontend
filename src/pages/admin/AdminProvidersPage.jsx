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
