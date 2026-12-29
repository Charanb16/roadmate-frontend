import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { assistanceService } from '../../services/api/assistanceService';
import { reviewService } from '../../services/api/reviewService';
import { apiError } from '../../services/api/client';
import { usePoll } from '../../hooks/usePoll';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingState } from '../../components/common/LoadingState';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { LiveMap } from '../../components/map/LiveMap';
import { ReviewModal } from '../../features/assistance/ReviewModal';
import { JobPhotos } from '../../features/jobs/JobPhotos';
import { PriceBreakdown } from '../../features/jobs/PriceBreakdown';
import { formatINR } from '../../utils/formatters';
import { isOpen, upiLink } from '../../utils/job';
import { Phone } from 'lucide-react';

const MESSAGES = {
  SEARCHING: 'Looking for a free mechanic within 8 km. We keep trying until one is found or you cancel.',
  OFFERED: 'Asking the nearest mechanic. This takes under a minute.',
  ACCEPTED: 'A mechanic accepted your request.',
  TRAVELLING: 'Your mechanic is on the way.',
  ARRIVED: 'Your mechanic has arrived and will photograph the vehicle before starting.',
  IN_SERVICE: 'Repair in progress.',
  COMPLETED: 'Repair finished.'
};

export function ActiveAssistancePage() {
  const { showToast } = useNotification();
  const [busy, setBusy] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  const load = useCallback(() => assistanceService.getRequests(), []);
  const { data: jobs, error, refresh } = usePoll(load, 4000);

  if (!jobs) {
    return error ? <p className="text-sm text-rose-400">{apiError(error)}</p> : <LoadingState message="Loading your request..." />;
  }

  // The open request, else a finished one still waiting for payment or a rating.
  const job = jobs.find(isOpen)
    || jobs.find((j) => j.status === 'COMPLETED' && !j.customer_paid_at && !j.payment_received_at)
    || (jobs[0]?.status === 'COMPLETED' && jobs[0].rating === null ? jobs[0] : null);

  if (!job) {
    return (
      <Card className="max-w-xl mx-auto text-center space-y-3">
        <p className="text-sm text-slate-300">You have no active request.</p>
        <Link to="/commuter/assist"><Button variant="safety">Get help</Button></Link>
      </Card>
    );
  }

  const run = async (action, done) => {
    setBusy(true);
    try {
      await action();
      if (done) showToast(done, 'success');
    } catch (e) {
      showToast(apiError(e), 'error');
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const assigned = job.provider_name && !['SEARCHING', 'OFFERED'].includes(job.status);
  const cancellable = ['SEARCHING', 'OFFERED', 'ACCEPTED', 'TRAVELLING'].includes(job.status);
  const finished = job.status === 'COMPLETED';

  return (
    <div className="max-w-xl mx-auto space-y-4">
      {error && <p className="text-sm text-rose-400">{apiError(error)}</p>}

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">{job.request_number}</span>
          <StatusIndicator status={job.status} />
        </div>
        <p className="text-base font-bold text-white">{MESSAGES[job.status]}</p>
        <p className="text-sm text-slate-300">{job.service_name} • {formatINR(Number(job.amount))}</p>
      </Card>

      {['ACCEPTED', 'TRAVELLING'].includes(job.status) && (
        <Card variant="amber" className="text-center space-y-1">
          <p className="text-xs text-slate-300">Give this code to your mechanic only when they reach you</p>
          <p className="text-4xl font-mono font-black tracking-[0.4em] text-white">{job.arrival_code}</p>
        </Card>
      )}

      {assigned && (
        <Card className="flex items-center justify-between gap-3">
          <div className="text-sm">
            <p className="font-bold text-white">{job.provider_name}</p>
            <p className="text-slate-400">
              {[
                job.provider_vehicle,
                job.provider_rating > 0 && `${Number(job.provider_rating).toFixed(1)} ★`,
                job.distance_km !== null && !finished && `${job.distance_km} km away`
              ].filter(Boolean).join(' • ')}
            </p>
          </div>
          {!finished && (
            <a href={`tel:${job.provider_phone}`} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-road-800 border border-slate-700 text-sm font-semibold">
              <Phone className="w-4 h-4" /> Call
            </a>
          )}
        </Card>
      )}

      {job.mechanic_location && <LiveMap customer={job} mechanic={job.mechanic_location} />}

      <JobPhotos key={job.photo_kinds.join()} job={job} />

      {finished && (
        <Card className="space-y-4">
          <PriceBreakdown job={job} />
          {job.payment_received_at ? (
            <p className="text-sm text-emerald-400 font-semibold">Payment confirmed by the mechanic.</p>
          ) : job.customer_paid_at ? (
            <p className="text-sm text-slate-300">Waiting for the mechanic to confirm your payment.</p>
          ) : (
            <div className="space-y-3">
              {job.mechanic_upi ? (
                <>
                  <a href={upiLink(job)} className="block text-center py-3 rounded-xl bg-safety-500 text-road-950 font-bold">
                    Pay {formatINR(Number(job.amount))} with a UPI app
                  </a>
                  <p className="text-xs text-slate-400">
                    UPI ID: <b className="select-all">{job.mechanic_upi}</b>. The button works on a phone with a UPI app.
                  </p>
                  <Button variant="secondary" className="w-full" disabled={busy} onClick={() => run(() => assistanceService.paid(job.id, 'UPI'))}>
                    I have paid by UPI
                  </Button>
                </>
              ) : (
                <p className="text-xs text-slate-400">This mechanic takes cash only.</p>
              )}
              <Button variant="secondary" className="w-full" disabled={busy} onClick={() => run(() => assistanceService.paid(job.id, 'CASH'))}>
                I paid cash
              </Button>
            </div>
          )}
          {job.rating === null && (
            <Button variant="outline" className="w-full" onClick={() => setIsReviewOpen(true)}>Rate your mechanic</Button>
          )}
        </Card>
      )}

      {cancellable && (
        <button
          type="button"
          disabled={busy}
          onClick={() => window.confirm('Cancel this request?') && run(() => assistanceService.cancel(job.id), 'Request cancelled.')}
          className="w-full text-sm text-rose-400 hover:underline"
        >
          Cancel request
        </button>
      )}

      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        requestNumber={job.request_number}
        providerName={job.provider_name}
        isLoading={busy}
        onSubmit={(review) => run(async () => {
          await reviewService.submitReview({ request_id: job.id, ...review });
          setIsReviewOpen(false);
        }, 'Thanks for your rating.')}
      />
    </div>
  );
}
