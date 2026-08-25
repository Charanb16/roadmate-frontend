import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { formatINR, formatDistance, formatRegNumber } from '../../utils/formatters';
import { Wrench, MapPin, Navigation, Car, Check, X, Clock } from 'lucide-react';

export function IncomingJobAlert({ request, onAccept, onDecline, isLoading }) {
  if (!request) return null;

  return (
    <Card variant="amber" className="p-5 space-y-4 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-safety-400 animate-ping" />
          <h4 className="text-sm font-extrabold text-slate-100 uppercase tracking-wider">
            Incoming Highway Dispatch Request
          </h4>
        </div>
        <span className="text-xs font-mono font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
          {request.request_number}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-road-950 border border-slate-800 text-center">
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated Earnings</span>
          <span className="text-base font-extrabold text-emerald-400">{formatINR(request.amount || 450)}</span>
        </div>
        <div className="border-x border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Distance</span>
          <span className="text-base font-extrabold text-slate-200">{formatDistance(4.2)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Travel Time</span>
          <span className="text-base font-extrabold text-safety-400">14 mins</span>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Customer:</span>
          <span className="font-bold text-slate-200">{request.user_name || 'Charan Reddy'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Vehicle:</span>
          <span className="font-semibold text-slate-200">
            {request.vehicle_details?.make} {request.vehicle_details?.model} ({formatRegNumber(request.vehicle_details?.registration_number)})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Problem:</span>
          <span className="font-bold text-safety-400">{request.service_name || request.category}</span>
        </div>
        <div className="flex items-start gap-1.5 text-slate-400 pt-1">
          <MapPin className="w-3.5 h-3.5 text-safety-400 shrink-0 mt-0.5" />
          <span className="truncate">{request.address}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button
          variant="secondary"
          size="md"
          onClick={() => onDecline(request.id)}
          leftIcon={<X className="w-4 h-4" />}
        >
          Decline
        </Button>
        <Button
          variant="safety"
          size="md"
          isLoading={isLoading}
          onClick={() => onAccept(request.id)}
          leftIcon={<Check className="w-4 h-4" />}
        >
          Accept & Dispatch
        </Button>
      </div>
    </Card>
  );
}
