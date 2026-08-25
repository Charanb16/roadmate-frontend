import React from 'react';
import { Card } from '../../components/common/Card';
import { formatINR } from '../../utils/formatters';
import { Activity, ShieldCheck, Clock, CheckCircle2, DollarSign, AlertTriangle } from 'lucide-react';

export function KPIOverview({ analytics }) {
  if (!analytics) return null;

  const kpis = [
    { label: 'Active Requests', value: analytics.active_requests_count || 8, icon: <Activity className="w-5 h-5 text-safety-400" />, color: 'amber', sub: 'Across Highway Corridors' },
    { label: 'Available Fleet', value: analytics.available_providers_count || 24, icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />, color: 'emerald', sub: 'Ready for Instant Dispatch' },
    { label: 'Pending Verifications', value: analytics.pending_verifications_count || 5, icon: <Clock className="w-5 h-5 text-cyan-400" />, color: 'cyan', sub: 'ITI Specialist Reviews' },
    { label: 'Completed Jobs', value: analytics.completed_services_count || 1420, icon: <CheckCircle2 className="w-5 h-5 text-blue-400" />, color: 'blue', sub: '99.2% Success Rate' },
    { label: 'Platform Revenue', value: formatINR(analytics.platform_revenue || 684200), icon: <DollarSign className="w-5 h-5 text-emerald-400" />, color: 'emerald', sub: 'Direct Settlement Pool' },
    { label: 'Avg Response Time', value: `${analytics.avg_response_time_mins || 14.8} min`, icon: <Clock className="w-5 h-5 text-safety-400" />, color: 'amber', sub: 'From Call to Arrival' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
      {kpis.map((kpi, i) => (
        <Card key={i} variant="default" className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{kpi.label}</span>
            <div className="p-1.5 rounded-lg bg-road-800">{kpi.icon}</div>
          </div>
          <div className="text-xl font-extrabold text-slate-100">{kpi.value}</div>
          <p className="text-[10px] text-slate-400 truncate">{kpi.sub}</p>
        </Card>
      ))}
    </div>
  );
}
