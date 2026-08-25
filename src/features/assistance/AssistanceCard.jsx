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
