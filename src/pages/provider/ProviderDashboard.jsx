import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { assistanceService } from '../../services/api/assistanceService';
import { providerService } from '../../services/api/providerService';
import { apiError } from '../../services/api/client';
import { usePoll } from '../../hooks/usePoll';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingState } from '../../components/common/LoadingState';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { JobPhotos } from '../../features/jobs/JobPhotos';
import { PriceBreakdown } from '../../features/jobs/PriceBreakdown';
import { enableAlerts, ringAlert } from '../../utils/alerts';
import { compressPhoto } from '../../utils/photo';
import { formatINR } from '../../utils/formatters';
import { directionsUrl, isOpen } from '../../utils/job';
import { Navigation, Phone, Camera } from 'lucide-react';

const HEARTBEAT_MS = 15000;
const OFFER_SECONDS = 45;

const getPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

/** Sends the mechanic's position while they are online or on a job. */
function useHeartbeat(active) {
  const [problem, setProblem] = useState(false);
  useEffect(() => {
    if (!active || !navigator.geolocation) return undefined;
    let coords;
    const send = () => coords && providerService.sendLocation(coords).catch(() => {});
    const watch = navigator.geolocation.watchPosition(
      (position) => {
        const first = !coords;
        coords = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        setProblem(false);
        if (first) send();
      },
      () => setProblem(true),
      { enableHighAccuracy: true, maximumAge: 10000 }
    );
    const timer = setInterval(send, HEARTBEAT_MS);
    // Ask the phone to keep the screen on, so requests are not missed.
    let lock;
    navigator.wakeLock?.request('screen').then((l) => { lock = l; }).catch(() => {});
    return () => {
      navigator.geolocation.clearWatch(watch);
      clearInterval(timer);
      lock?.release().catch(() => {});
    };
  }, [active]);
  return problem;
}

function PhotoButton({ label, disabled, onPick }) {
  return (
    <label className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-600 text-sm font-semibold text-slate-200 cursor-pointer hover:border-safety-500 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <Camera className="w-4 h-4" />
      {label}
      <input
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) onPick(file);
        }}
      />
    </label>
  );
}

function Offer({ job, busy, onAccept, onDecline }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Math.max(0, Math.min(OFFER_SECONDS,
    Math.round(OFFER_SECONDS - (now - new Date(job.offered_at).getTime()) / 1000)));

  return (
    <Card variant="amber" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-white">New request</h2>
        <span className="text-sm font-mono font-bold text-safety-400">{left}s</span>
      </div>
      <p className="text-sm text-slate-200">
        {job.service_name} • {job.distance_km} km away • <b>{formatINR(Number(job.amount))}</b>
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" size="lg" disabled={busy} onClick={onDecline}>Decline</Button>
        <Button variant="safety" size="lg" isLoading={busy} onClick={onAccept}>Accept</Button>
      </div>
    </Card>
  );
}

function ActiveJob({ job, busy, run }) {
  const [code, setCode] = useState('');
  const [parts, setParts] = useState([]);
  const [shots, setShots] = useState(0); // reloads the pictures after a retake
  const hasAfter = job.photo_kinds.includes('AFTER');
  const vehicle = job.vehicle_details;
  const total = Number(job.amount) +
    job.parts_offered.filter((p) => parts.includes(p.id)).reduce((sum, p) => sum + Number(p.price), 0);
  const upload = (kind) => (file) => run(async () => {
    await assistanceService.uploadPhoto(job.id, kind, await compressPhoto(file));
    setShots((n) => n + 1);
  });

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-white">{job.service_name}</h2>
        <StatusIndicator status={job.status} />
      </div>

      <div className="text-sm text-slate-300 space-y-1">
        <p><b className="text-white">{job.user_name}</b></p>
        {vehicle && <p>{vehicle.make} {vehicle.model} • {vehicle.registration_number}</p>}
        <p>{job.description}</p>
        {job.address && <p className="text-slate-400">{job.address}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <a href={`tel:${job.user_phone}`} className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-road-800 border border-slate-700 text-sm font-semibold">
          <Phone className="w-4 h-4" /> Call
        </a>
        <a href={directionsUrl(job.latitude, job.longitude)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-road-800 border border-slate-700 text-sm font-semibold">
          <Navigation className="w-4 h-4" /> Directions
        </a>
      </div>

      {job.status === 'ACCEPTED' && (
        <Button size="lg" className="w-full" isLoading={busy} onClick={() => run(() => assistanceService.travel(job.id))}>
          Start travelling
        </Button>
      )}

      {job.status === 'TRAVELLING' && (
        <form
          className="space-y-2"
          onSubmit={(e) => { e.preventDefault(); run(() => assistanceService.arrive(job.id, code)); }}
        >
          <label className="block text-xs text-slate-400" htmlFor="code">
            When you arrive, ask the customer for their 4-digit code.
          </label>
          <div className="flex gap-3">
            <input
              id="code"
              inputMode="numeric"
              maxLength={4}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="0000"
              className="w-28 bg-road-950 border border-slate-700 rounded-xl px-3 text-center text-xl font-mono tracking-widest text-white"
            />
            <Button type="submit" size="lg" className="flex-1" disabled={code.length !== 4} isLoading={busy}>
              Confirm arrival
            </Button>
          </div>
        </form>
      )}

      {job.status === 'ARRIVED' && (
        <PhotoButton label="Photo before repair (starts the job)" disabled={busy} onPick={upload('BEFORE')} />
      )}

      <JobPhotos key={shots} job={job} />

      {job.status === 'IN_SERVICE' && (
        <div className="space-y-4">
          <PhotoButton label={hasAfter ? 'Retake after photo' : 'Photo after repair'} disabled={busy} onPick={upload('AFTER')} />
          {job.parts_offered.length > 0 && (
            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold text-slate-300 mb-1">Parts fitted (leave empty if none)</legend>
              {job.parts_offered.map((part) => (
                <label key={part.id} className="flex items-center justify-between gap-3 text-sm text-slate-200">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={parts.includes(part.id)}
                      onChange={(e) => setParts(e.target.checked ? [...parts, part.id] : parts.filter((id) => id !== part.id))}
                    />
                    {part.name}
                  </span>
                  <span>{formatINR(Number(part.price))}</span>
                </label>
              ))}
            </fieldset>
          )}
          <Button
            variant="safety"
            size="lg"
            className="w-full"
            disabled={!hasAfter}
            isLoading={busy}
            onClick={() => run(() => assistanceService.complete(job.id, parts))}
          >
            Complete job • {formatINR(total)}
          </Button>
        </div>
      )}

      {['ACCEPTED', 'TRAVELLING'].includes(job.status) && (
        <button
          type="button"
          disabled={busy}
          onClick={() => window.confirm('Give this job to another mechanic?') && run(() => assistanceService.decline(job.id))}
          className="w-full text-xs text-rose-400 hover:underline"
        >
          I cannot make it
        </button>
      )}
    </Card>
  );
}

export function ProviderDashboard() {
  const { showToast } = useNotification();
  const [busy, setBusy] = useState(false);
  const previous = useRef(null);

  const load = useCallback(async () => {
    const [jobs, availability, profile] = await Promise.all([
      assistanceService.getRequests(),
      providerService.getAvailability(),
      providerService.getMe()
    ]);
    return { jobs, availability, profile };
  }, []);
  const { data, error, refresh } = usePoll(load, 4000);

  const job = data?.jobs.find(isOpen);
  const status = data?.availability.status;
  const locationProblem = useHeartbeat(status === 'AVAILABLE' || !!job);

  // Tell the mechanic about new offers, and about offers or jobs that were taken away.
  useEffect(() => {
    if (!data) return;
    const before = previous.current;
    previous.current = job ? { id: job.id, status: job.status } : null;
    if (job?.status === 'OFFERED' && before?.id !== job.id) {
      ringAlert('New Roadmate request', `${job.service_name}, ${job.distance_km} km away`);
    }
    if (before && !job) {
      const old = data.jobs.find((j) => j.id === before.id);
      if (old?.status === 'CANCELLED') {
        ringAlert('Job cancelled', 'The customer cancelled.');
        showToast('The customer cancelled this job.', 'warning', 8000);
      } else if (!old && before.status === 'OFFERED' && data.availability.status === 'OFFLINE') {
        showToast('You missed a request, so you are now offline.', 'warning', 8000);
      }
    }
  }, [data, job, showToast]);

  const run = async (action) => {
    setBusy(true);
    try {
      await action();
    } catch (e) {
      showToast(apiError(e), 'error');
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const toggle = () => {
    enableAlerts();
    run(async () => {
      if (status === 'AVAILABLE') return providerService.setAvailability('OFFLINE');
      let coords;
      try {
        coords = await getPosition();
      } catch {
        showToast('Allow location access to go online.', 'error');
        return null;
      }
      return providerService.setAvailability('AVAILABLE', coords);
    });
  };

  if (!data) {
    return error ? <p className="text-sm text-rose-400">{apiError(error)}</p> : <LoadingState message="Loading your jobs..." />;
  }

  const approved = data.availability.verification === 'APPROVED';
  const unpaid = data.jobs.filter((j) => j.status === 'COMPLETED' && !j.payment_received_at).slice(0, 3);

  return (
    <div className="space-y-4 max-w-xl" onClick={enableAlerts}>
      {error && <p className="text-sm text-rose-400">{apiError(error)}</p>}

      {!approved && (
        <Card variant="amber" className="text-sm text-slate-200">
          {data.availability.verification === 'REJECTED'
            ? 'Your application was not approved. Contact Roadmate support.'
            : 'Your account is waiting for approval. Complete your profile meanwhile.'}
        </Card>
      )}

      {approved && !data.profile.upi_id && (
        <p className="text-sm text-amber-400">
          <Link to="/provider/profile" className="underline">Add your UPI ID</Link> so customers can pay you online.
        </p>
      )}

      {approved && !job && (
        <Card className="space-y-3 text-center">
          <StatusIndicator status={status} label={status === 'AVAILABLE' ? 'Online, waiting for requests' : 'Offline'} />
          <Button variant={status === 'AVAILABLE' ? 'secondary' : 'safety'} size="lg" className="w-full" isLoading={busy} onClick={toggle}>
            {status === 'AVAILABLE' ? 'Go offline' : 'Go online'}
          </Button>
          {status === 'AVAILABLE' && (
            <p className="text-xs text-slate-400">Keep this page open with the sound on. Alerts cannot reach you once it is closed.</p>
          )}
        </Card>
      )}

      {locationProblem && <p className="text-sm text-rose-400">Your location is not being shared. You will not receive requests.</p>}

      {job?.status === 'OFFERED' && (
        <Offer
          key={job.id}
          job={job}
          busy={busy}
          onAccept={() => run(() => assistanceService.accept(job.id))}
          onDecline={() => run(() => assistanceService.decline(job.id))}
        />
      )}

      {job && job.status !== 'OFFERED' && <ActiveJob key={job.id} job={job} busy={busy} run={run} />}

      {unpaid.map((done) => (
        <Card key={done.id} className="space-y-3">
          <h3 className="text-sm font-bold text-white">Collect payment • {done.request_number}</h3>
          <PriceBreakdown job={done} />
          <p className="text-xs text-slate-400">
            {done.payment_method
              ? `Customer says they paid by ${done.payment_method === 'UPI' ? 'UPI' : 'cash'}. Check before confirming.`
              : 'Waiting for the customer to pay by UPI or cash.'}
          </p>
          <Button className="w-full" disabled={busy} onClick={() => run(() => assistanceService.received(done.id))}>
            I received {formatINR(Number(done.amount))}
          </Button>
        </Card>
      ))}
    </div>
  );
}
