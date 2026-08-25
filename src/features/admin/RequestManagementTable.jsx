import React from 'react';
import { Table } from '../../components/common/Table';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { Button } from '../../components/common/Button';
import { formatINR, formatDateTime, formatRegNumber } from '../../utils/formatters';
import { Eye, MapPin } from 'lucide-react';

export function RequestManagementTable({ requests = [], onViewDetail }) {
  const columns = [
    {
      header: 'Request #',
      render: (r) => (
        <span className="font-mono text-xs font-bold text-safety-400 bg-road-950 px-2 py-1 rounded border border-slate-800">
          {r.request_number}
        </span>
      )
    },
    {
      header: 'Customer & Vehicle',
      render: (r) => (
        <div>
          <div className="font-bold text-slate-100 text-xs">{r.user_name || 'Customer'}</div>
          <div className="text-[11px] text-slate-400">
            {r.vehicle_details?.make} {r.vehicle_details?.model} ({formatRegNumber(r.vehicle_details?.registration_number)})
          </div>
        </div>
      )
    },
    {
      header: 'Problem & Location',
      render: (r) => (
        <div className="max-w-xs">
          <div className="font-semibold text-slate-200 text-xs truncate">{r.service_name || r.category}</div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-safety-400 shrink-0" />
            <span className="truncate">{r.address}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Specialist',
      render: (r) => (
        <span className="text-xs text-slate-300 font-medium">
          {r.provider_name || 'Unassigned'}
        </span>
      )
    },
    {
      header: 'Status',
      render: (r) => <StatusIndicator status={r.status} />
    },
    {
      header: 'Fee',
      render: (r) => <span className="text-xs font-bold text-slate-200">{formatINR(r.amount)}</span>
    },
    {
      header: 'Timestamp',
      render: (r) => <span className="text-[11px] text-slate-400">{formatDateTime(r.created_at)}</span>
    },
    {
      header: 'Action',
      render: (r) => (
        <Button variant="ghost" size="sm" onClick={() => onViewDetail && onViewDetail(r)}>
          <Eye className="w-4 h-4 text-slate-400" />
        </Button>
      )
    }
  ];

  return <Table columns={columns} data={requests} emptyMessage="No assistance requests recorded." />;
}
