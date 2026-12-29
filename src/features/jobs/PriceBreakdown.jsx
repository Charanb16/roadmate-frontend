import React from 'react';
import { formatINR } from '../../utils/formatters';

export function PriceBreakdown({ job }) {
  const parts = job.parts_used || [];
  const service = Number(job.amount) - parts.reduce((sum, p) => sum + Number(p.price), 0);
  return (
    <div className="text-sm space-y-1">
      <div className="flex justify-between text-slate-300"><span>{job.service_name}</span><span>{formatINR(service)}</span></div>
      {parts.map((p) => (
        <div key={p.id} className="flex justify-between text-slate-300"><span>{p.name}</span><span>{formatINR(Number(p.price))}</span></div>
      ))}
      <div className="flex justify-between font-bold text-white border-t border-slate-800 pt-1">
        <span>Total</span><span>{formatINR(Number(job.amount))}</span>
      </div>
    </div>
  );
}
