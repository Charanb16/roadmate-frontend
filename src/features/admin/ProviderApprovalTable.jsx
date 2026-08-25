import React from 'react';
import { Table } from '../../components/common/Table';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Avatar } from '../../components/common/Avatar';
import { ShieldCheck, Check, X, Eye } from 'lucide-react';

export function ProviderApprovalTable({ providers = [], onApprove, onReject, onViewDetail }) {
  const columns = [
    {
      header: 'Specialist',
      render: (p) => (
        <div className="flex items-center gap-3">
          <Avatar src={p.avatar} name={p.name} size="sm" isVerified={p.is_verified} />
          <div>
            <div className="font-bold text-slate-100">{p.name}</div>
            <div className="text-[11px] text-slate-400">{p.phone}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Qualification Type',
      render: (p) => (
        <div>
          <span className="text-xs font-semibold text-slate-200 block">
            {p.provider_type === 'ITI_GRADUATE' ? 'ITI Graduate MMV' : 'Field-Tested Specialist'}
          </span>
          <span className="text-[11px] text-slate-400">{p.experience_years} years exp</span>
        </div>
      )
    },
    {
      header: 'Verification Status',
      render: (p) => (
        <Badge
          variant={
            p.verification_status === 'APPROVED' ? 'verified' :
            p.verification_status === 'REJECTED' ? 'rose' : 'amber'
          }
        >
          {p.verification_status || 'PENDING'}
        </Badge>
      )
    },
    {
      header: 'Rating & Jobs',
      render: (p) => (
        <span className="text-xs text-slate-300">
          <b>{p.rating} ★</b> ({p.completed_jobs || 0} jobs)
        </span>
      )
    },
    {
      header: 'Actions',
      render: (p) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetail && onViewDetail(p)}
            title="View Details"
          >
            <Eye className="w-4 h-4 text-slate-400" />
          </Button>
          {p.verification_status !== 'APPROVED' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onApprove(p.id)}
              leftIcon={<Check className="w-3.5 h-3.5" />}
            >
              Approve
            </Button>
          )}
          {p.verification_status !== 'REJECTED' && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => onReject(p.id)}
              leftIcon={<X className="w-3.5 h-3.5" />}
            >
              Reject
            </Button>
          )}
        </div>
      )
    }
  ];

  return <Table columns={columns} data={providers} emptyMessage="No specialists pending review." />;
}
