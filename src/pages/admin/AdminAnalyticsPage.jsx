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
