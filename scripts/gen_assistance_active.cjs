const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. TimelineTracker.jsx
write('src/features/assistance/TimelineTracker.jsx', `
import React from 'react';
import { useAssistanceProgression } from '../../hooks/useAssistanceProgression';
import { CheckCircle2, Clock, Circle } from 'lucide-react';

export function TimelineTracker({ status = 'ACCEPTED' }) {
  const { steps, currentStepIndex, isCompleted, isCancelled } = useAssistanceProgression(status);

  if (isCancelled) {
    return (
      <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-rose-300 text-xs font-semibold text-center">
        This assistance request has been cancelled.
      </div>
    );
  }

  return (
    <div className="w-full py-4">
      <div className="relative flex items-center justify-between">
        {/* Connecting Progress Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-road-800 w-full z-0" />
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-safety-500 transition-all duration-500 z-0"
          style={{ width: \`\${(currentStepIndex / (steps.length - 1)) * 100}%\` }}
        />

        {steps.map((s, idx) => {
          const isDone = idx <= currentStepIndex;
          const isCurrent = idx === currentStepIndex;

          return (
            <div key={s.key} className="relative z-10 flex flex-col items-center group">
              <div
                className={\`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 \${
                  isDone
                    ? 'bg-safety-500 border-safety-400 text-road-950 font-bold shadow-glow-amber'
                    : 'bg-road-900 border-slate-700 text-slate-500'
                } \${isCurrent ? 'ring-4 ring-safety-500/20 scale-110' : ''}\`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="text-[10px]">{idx + 1}</span>
                )}
              </div>
              <span className={\`text-[11px] font-semibold mt-2 text-center max-w-[70px] hidden sm:block \${
                isCurrent ? 'text-safety-400 font-bold' : isDone ? 'text-slate-200' : 'text-slate-500'
              }\`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
`);

// 2. ActiveAssistanceTracker.jsx
write('src/features/assistance/ActiveAssistanceTracker.jsx', `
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
                    alert(\`Simulated Call Connected to specialist \${request.provider_name || 'Rajesh Kumar'} (+91 98765 43210)\`);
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
`);

// 3. AssistanceCard.jsx
write('src/features/assistance/AssistanceCard.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { formatINR, formatDate, formatRegNumber } from '../../utils/formatters';
import { Wrench, Calendar, MapPin, ChevronRight, User, Star } from 'lucide-react';

export function AssistanceCard({ request, onClick }) {
  return (
    <Card
      variant="interactive"
      onClick={onClick}
      className="flex flex-col justify-between p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-safety-400">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-100">{request.service_name || request.category}</h4>
              <span className="font-mono text-[10px] text-slate-400 bg-road-950 px-1.5 py-0.2 rounded border border-slate-800">
                {request.request_number}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {request.vehicle_details?.make} {request.vehicle_details?.model} ({formatRegNumber(request.vehicle_details?.registration_number)})
            </p>
          </div>
        </div>

        <StatusIndicator status={request.status} />
      </div>

      <div className="p-3 rounded-xl bg-road-950/70 border border-slate-800/80 space-y-1.5 text-xs text-slate-400">
        <div className="flex items-center gap-1.5 truncate">
          <MapPin className="w-3.5 h-3.5 text-safety-400 shrink-0" />
          <span className="truncate">{request.address}</span>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {formatDate(request.created_at)}
          </span>
          <span className="font-bold text-slate-200">{formatINR(request.amount)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
        <span className="flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-slate-500" />
          <span>Specialist: <b className="text-slate-300">{request.provider_name || 'Rajesh Kumar'}</b></span>
        </span>
        {request.has_review && (
          <span className="flex items-center gap-1 text-amber-400 font-bold text-xs">
            <Star className="w-3 h-3 fill-amber-400" /> {request.rating} ★
          </span>
        )}
      </div>
    </Card>
  );
}
`);

// 4. ReviewModal.jsx
write('src/features/assistance/ReviewModal.jsx', `
import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { Rating } from '../../components/common/Rating';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { Star, CheckCircle2 } from 'lucide-react';

const FEEDBACK_TAGS = [
  'Fast Arrival',
  'Professional',
  'Helpful',
  'Friendly',
  'Good Communication',
  'Accurate Diagnostics',
  'Clean Tools',
  'Fair Callout Rate'
];

export function ReviewModal({ isOpen, onClose, onSubmit, requestNumber, providerName, isLoading }) {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Fast Arrival', 'Professional']);
  const [comment, setComment] = useState('');

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      rating,
      tags: selectedTags,
      comment
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Your Roadside Assistance">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center space-y-2">
          <h4 className="text-base font-bold text-slate-100">How was your service with {providerName || 'your specialist'}?</h4>
          <p className="text-xs text-slate-400">Request {requestNumber}</p>
          <div className="flex justify-center py-2">
            <Rating value={rating} onChange={setRating} size="lg" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
            What went well? (Select feedback tags)
          </label>
          <div className="flex flex-wrap gap-2">
            {FEEDBACK_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={\`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all \${
                    isSelected
                      ? 'bg-safety-500 text-road-950 shadow-glow-amber'
                      : 'bg-road-800 text-slate-300 hover:bg-road-700'
                  }\`}
                >
                  {tag} {isSelected && '✓'}
                </button>
              );
            })}
          </div>
        </div>

        <Textarea
          label="Leave a review comment"
          rows={3}
          placeholder="e.g. Arrived on the highway in 15 minutes, polite and fixed my battery immediately..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            Skip for Now
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Submit Review
          </Button>
        </div>
      </form>
    </Modal>
  );
}
`);
