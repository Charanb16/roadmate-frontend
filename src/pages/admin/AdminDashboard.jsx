import React, { useCallback, useState } from 'react';
import { adminService } from '../../services/api/adminService';
import { apiError } from '../../services/api/client';
import { usePoll } from '../../hooks/usePoll';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingState } from '../../components/common/LoadingState';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { formatDateTime, formatINR } from '../../utils/formatters';

export function AdminDashboard() {
  const { showToast } = useNotification();
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const [stats, mechanics, jobs] = await Promise.all([
      adminService.getAnalytics(),
      adminService.getProviders(),
      adminService.getRequests()
    ]);
    return { stats, mechanics, jobs };
  }, []);
  const { data, error, refresh } = usePoll(load, 10000);

  if (!data) {
    return error ? <p className="text-sm text-rose-400">{apiError(error)}</p> : <LoadingState message="Loading dashboard..." />;
  }

  const decide = async (action, id) => {
    setBusy(true);
    try {
      await action(id);
    } catch (e) {
      showToast(apiError(e), 'error');
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const { stats, mechanics, jobs } = data;
  const cards = [
    ['Active requests', stats.active],
    ['Waiting for a mechanic', stats.waiting],
    ['Mechanics online', stats.online_mechanics],
    ['Awaiting approval', stats.pending_approvals],
    ['Completed', stats.completed],
    ['Cancelled', stats.cancelled],
    ['Value of completed jobs', formatINR(Number(stats.job_value))],
    ['Average time to arrive', stats.avg_arrival_mins === null ? '—' : `${stats.avg_arrival_mins} min`],
    ['Average rating', stats.avg_rating === null ? '—' : `${Number(stats.avg_rating).toFixed(1)} ★`]
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Operations</h1>
      {error && <p className="text-sm text-rose-400">{apiError(error)}</p>}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {cards.map(([label, value]) => (
          <Card key={label} className="p-4">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="text-xl font-extrabold text-white">{value}</p>
          </Card>
        ))}
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">Mechanics</h2>
        <Card className="divide-y divide-slate-800 py-1">
          {mechanics.length === 0 && <p className="text-sm text-slate-400 py-3">No mechanics have signed up.</p>}
          {mechanics.map((m) => (
            <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <p className="font-semibold text-slate-100">{m.name || m.email}</p>
                <p className="text-xs text-slate-400">
                  {m.phone} • {m.service_vehicle || 'No vehicle given'} • {m.verification_status} • {m.availability_status}
                </p>
              </div>
              <div className="flex gap-2">
                {m.verification_status !== 'APPROVED' && (
                  <Button size="sm" disabled={busy} onClick={() => decide(adminService.approveProvider, m.id)}>Approve</Button>
                )}
                {m.verification_status !== 'REJECTED' && (
                  <Button size="sm" variant="danger" disabled={busy} onClick={() => window.confirm(`Reject ${m.name}?`) && decide(adminService.rejectProvider, m.id)}>
                    Reject
                  </Button>
                )}
              </div>
            </div>
          ))}
        </Card>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">Requests</h2>
        <Card className="divide-y divide-slate-800 py-1">
          {jobs.length === 0 && <p className="text-sm text-slate-400 py-3">No requests yet.</p>}
          {jobs.slice(0, 50).map((j) => (
            <div key={j.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <p className="font-semibold text-slate-100">{j.service_name} • {formatINR(Number(j.amount))}</p>
                <p className="text-xs text-slate-400">
                  {j.request_number} • {formatDateTime(j.created_at)} • {j.user_name} {j.user_phone}
                  {j.provider_name ? ` → ${j.provider_name}` : ''}
                </p>
              </div>
              <StatusIndicator status={j.status} />
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}
