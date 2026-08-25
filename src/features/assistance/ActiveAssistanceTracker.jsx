import React, { useState } from 'react';
import { LiveTrackingMap } from '../../components/map/LiveTrackingMap';
import { TimelineTracker } from './TimelineTracker';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Avatar } from '../../components/common/Avatar';
import { Rating } from '../../components/common/Rating';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';
import { formatINR, formatDistance, formatETA, formatRegNumber } from '../../utils/formatters';
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  XCircle,
  Car,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Wrench
} from 'lucide-react';

export function ActiveAssistanceTracker({
  request,
  specialistLocation,
  etaMinutes,
  travelDistanceKm,
  onCancel,
  onComplete,
  onOpenReview
}) {
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isContacting, setIsContacting] = useState(false);

  if (!request) return null;

  const isCompleted = request.status === 'COMPLETED';

  return (
    <div className="space-y-6">
      {/* Top Banner Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-road-900 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-safety-400">
            <Wrench className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-100">{request.service_name || request.category}</h2>
              <span className="font-mono text-xs text-slate-400 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
                {request.request_number}
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-safety-400" />
              <span className="truncate max-w-md">{request.address}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <StatusIndicator status={request.status} />
          {!isCompleted && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => setIsCancelDialogOpen(true)}
              leftIcon={<XCircle className="w-3.5 h-3.5" />}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>

      {/* Progress Timeline */}
      <Card variant="glass" className="p-5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Live Response Pipeline</h4>
        <TimelineTracker status={request.status} />
      </Card>

      {/* Map & Live Tracking Surface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LiveTrackingMap
            commuterLocation={{ lat: request.latitude, lng: request.longitude }}
            specialistLocation={specialistLocation}
            status={request.status}
            etaMinutes={etaMinutes}
            distanceKm={travelDistanceKm}
            providerName={request.provider_name || 'Rajesh Kumar'}
            className="h-[380px] w-full rounded-2xl overflow-hidden shadow-2xl"
          />
        </div>

        {/* Assigned Specialist & Vehicle Details */}
        <div className="space-y-4">
          <Card variant="amber" className="p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Assigned Specialist</span>
              <span className="text-xs font-mono font-bold text-emerald-400">VERIFIED ✓</span>
            </div>

            <div className="flex items-center gap-3">
              <Avatar
                name={request.provider_name || 'Rajesh Kumar'}
                size="lg"
                isVerified={true}
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-bold text-slate-100 truncate">{request.provider_name || 'Rajesh Kumar'}</h4>
                <p className="text-xs text-slate-400 truncate">{request.provider_vehicle || 'Mahindra Bolero Mobile Van'}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Rating value={request.provider_rating || 4.9} readonly size="sm" />
                  <span className="text-xs font-bold text-slate-300">4.9 ★</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsContacting(true);
                  setTimeout(() => {
                    alert(`Simulated Call Connected to specialist ${request.provider_name || 'Rajesh Kumar'} (+91 98765 43210)`);
                    setIsContacting(false);
                  }, 400);
                }}
                isLoading={isContacting}
                leftIcon={<Phone className="w-4 h-4" />}
              >
                Call Specialist
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => alert('Direct messaging simulation: "Specialist is 4 km away navigating towards your vehicle."')}
                leftIcon={<MessageSquare className="w-4 h-4" />}
              >
                Message
              </Button>
            </div>
          </Card>

          {/* Vehicle Stranded Card */}
          <Card variant="default" className="p-4 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Stranded Vehicle</span>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5 text-safety-400" />
                <span className="text-sm font-bold text-slate-200">
                  {request.vehicle_details?.make} {request.vehicle_details?.model}
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
                {formatRegNumber(request.vehicle_details?.registration_number)}
              </span>
            </div>
            <p className="text-xs text-slate-400 pt-1 border-t border-slate-800/80">
              Problem: <span className="text-slate-200">{request.description}</span>
            </p>
          </Card>
        </div>
      </div>

      {/* Completion & Review Card when completed */}
      {isCompleted && (
        <Card variant="amber" className="p-6 text-center max-w-xl mx-auto space-y-4 animate-in zoom-in-95">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-emerald">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-100">You're back on the road!</h3>
            <p className="text-xs text-slate-400 mt-1">Service completed by {request.provider_name}. Total paid: <b>{formatINR(request.amount)}</b></p>
          </div>

          {!request.has_review ? (
            <Button
              variant="safety"
              size="lg"
              className="w-full"
              onClick={onOpenReview}
            >
              Rate Your Roadside Experience ★
            </Button>
          ) : (
            <div className="p-3 bg-road-950 rounded-xl border border-slate-800 text-xs text-slate-300">
              Thank you! Your feedback ({request.rating} ★) has been submitted.
            </div>
          )}
        </Card>
      )}

      {/* Cancel Confirmation */}
      <ConfirmationDialog
        isOpen={isCancelDialogOpen}
        onClose={() => setIsCancelDialogOpen(false)}
        title="Cancel Assistance Request?"
        message="Are you sure you want to cancel? The dispatched specialist is currently travelling to your location."
        confirmText="Yes, Cancel Request"
        isDanger={true}
        onConfirm={() => {
          setIsCancelDialogOpen(false);
          onCancel('Cancelled by commuter');
        }}
      />
    </div>
  );
}
