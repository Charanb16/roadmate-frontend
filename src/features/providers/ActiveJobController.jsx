import React, { useState } from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LiveTrackingMap } from '../../components/map/LiveTrackingMap';
import { DEMO_MODE } from '../../services/api/client';
import { formatINR, formatRegNumber } from '../../utils/formatters';
import {
  Navigation,
  CheckCircle2,
  Phone,
  MessageSquare,
  Wrench,
  MapPin,
  Car,
  DollarSign,
  AlertOctagon
} from 'lucide-react';

export function ActiveJobController({
  job,
  onUpdateStatus,
  onCompleteJob,
  isLoading
}) {
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [partIds, setPartIds] = useState([]);

  if (!job) return null;

  const getNextAction = () => {
    switch (job.status) {
      case 'ACCEPTED':
        return {
          label: 'Start Travelling to Location',
          nextStatus: 'TRAVELLING',
          variant: 'primary',
          icon: <Navigation className="w-4 h-4" />
        };
      case 'TRAVELLING':
        return {
          label: 'Mark as Arrived on Site',
          nextStatus: 'ARRIVED',
          variant: 'safety',
          icon: <CheckCircle2 className="w-4 h-4" />
        };
      case 'ARRIVED':
        return {
          label: 'Start Service / Diagnostics',
          nextStatus: 'IN_SERVICE',
          variant: 'safety',
          icon: <Wrench className="w-4 h-4" />
        };
      case 'IN_SERVICE':
        return {
          label: 'Complete Service & Bill',
          isComplete: true,
          variant: 'safety',
          icon: <DollarSign className="w-4 h-4" />
        };
      default:
        return null;
    }
  };

  const action = getNextAction();

  return (
    <div className="space-y-6">
      {/* Active Job Header HUD */}
      <Card variant="amber" className="p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-safety-400 bg-road-950 px-2 py-0.5 rounded border border-slate-800 mr-2">
              {job.request_number}
            </span>
            <span className="text-xs uppercase font-bold text-slate-300">Active Job In Progress</span>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Current Status: {job.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5">Customer & Phone:</span>
            <span className="text-sm font-bold text-slate-100">{job.user_name}</span>
            <p className="text-slate-400">{job.user_phone || 'No phone on file'}</p>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Vehicle:</span>
            <span className="text-sm font-bold text-slate-100">
              {job.vehicle_details?.make} {job.vehicle_details?.model}
            </span>
            <p className="font-mono text-safety-400">{formatRegNumber(job.vehicle_details?.registration_number)}</p>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Fixed Price:</span>
            <span className="text-sm font-bold text-emerald-400">{formatINR(job.amount)}</span>
          </div>
        </div>
      </Card>

      {/* Map & Turn-by-Turn GPS HUD */}
      {DEMO_MODE ? <LiveTrackingMap
        commuterLocation={{ lat: job.latitude, lng: job.longitude }}
        specialistLocation={{ lat: 17.7215, lng: 83.2985 }}
        status={job.status}
        etaMinutes={12}
        distanceKm={3.8}
        providerName="You (Specialist)"
        className="h-80 w-full rounded-2xl overflow-hidden shadow-2xl"
      /> : (
        <a className="block text-sm font-bold text-cyan-400 underline" target="_blank" rel="noreferrer"
          href={`https://www.google.com/maps/dir/?api=1&destination=${job.latitude},${job.longitude}`}>
          Get directions to the customer
        </a>
      )}

      {/* Provider Action Progression Controls */}
      <Card variant="glass" className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => { window.location.href = `tel:${job.user_phone}`; }}
            leftIcon={<Phone className="w-4 h-4" />}
          >
            Call Customer
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => { window.location.href = `sms:${job.user_phone}`; }}
            leftIcon={<MessageSquare className="w-4 h-4" />}
          >
            SMS
          </Button>
        </div>

        {action?.isComplete && (
          <div className="text-xs text-slate-300 space-y-1">
            {(job.parts_offered || []).map((part) => (
              <label key={part.id} className="flex items-center gap-2">
                <input type="checkbox" checked={partIds.includes(part.id)}
                  onChange={(e) => setPartIds(e.target.checked ? [...partIds, part.id] : partIds.filter((id) => id !== part.id))} />
                {part.name} ({formatINR(Number(part.price))})
              </label>
            ))}
            <p className="font-bold text-emerald-400">
              To collect: {formatINR((job.parts_offered || []).filter((p) => partIds.includes(p.id))
                .reduce((sum, p) => sum + Number(p.price), Number(job.amount)))}
            </p>
          </div>
        )}

        {action && (
          <Button
            variant={action.variant}
            size="lg"
            className="w-full sm:w-auto font-bold px-6"
            isLoading={isLoading}
            onClick={() => {
              if (action.isComplete) {
                onCompleteJob(job.id, partIds);
              } else {
                onUpdateStatus(action.nextStatus);
              }
            }}
            leftIcon={action.icon}
          >
            {action.label}
          </Button>
        )}
      </Card>
    </div>
  );
}
