import React, { useEffect, useState } from 'react';
import { assistanceService } from '../../services/api/assistanceService';
import { apiError } from '../../services/api/client';
import { Card } from '../../components/common/Card';
import { LoadingState } from '../../components/common/LoadingState';
import { formatDateTime, formatINR } from '../../utils/formatters';

const total = (jobs) => jobs.reduce((sum, j) => sum + Number(j.amount), 0);

export function ProviderEarningsPage() {
  const [jobs, setJobs] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    assistanceService.getRequests()
      .then((all) => setJobs(all.filter((j) => j.status === 'COMPLETED')))
      .catch((e) => setError(apiError(e)));
  }, []);

  if (error) return <p className="text-sm text-rose-400">{error}</p>;
  if (!jobs) return <LoadingState message="Loading earnings..." />;

  const today = jobs.filter((j) => new Date(j.completed_at).toDateString() === new Date().toDateString());
  const stats = [
    ['Today', formatINR(total(today))],
    ['All completed jobs', formatINR(total(jobs))],
    ['Not yet confirmed received', formatINR(total(jobs.filter((j) => !j.payment_received_at)))]
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Earnings</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(([label, value]) => (
          <Card key={label}>
            <p className="text-xs text-slate-400">{label}</p>
            <p className="text-2xl font-extrabold text-white">{value}</p>
          </Card>
        ))}
      </div>
      <Card className="divide-y divide-slate-800 py-1">
        {jobs.length === 0 && <p className="text-sm text-slate-400 py-4">No completed jobs yet.</p>}
        {jobs.map((j) => (
          <div key={j.id} className="flex items-center justify-between gap-3 py-3 text-sm">
            <div>
              <p className="font-semibold text-slate-100">{j.service_name}</p>
              <p className="text-xs text-slate-400">{j.request_number} • {formatDateTime(j.completed_at)}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-white">{formatINR(Number(j.amount))}</p>
              <p className="text-xs text-slate-400">{j.payment_received_at ? 'Received' : 'Unconfirmed'}</p>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
