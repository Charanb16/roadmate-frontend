import React, { useState, useEffect } from 'react';
import { assistanceService } from '../../services/api/assistanceService';
import { AssistanceCard } from '../../features/assistance/AssistanceCard';
import { Tabs } from '../../components/common/Tabs';
import { EmptyState } from '../../components/common/EmptyState';
import { Skeleton } from '../../components/common/Skeleton';
import { Drawer } from '../../components/common/Drawer';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { JobPhotos } from '../../features/jobs/JobPhotos';
import { formatINR, formatDateTime, formatRegNumber } from '../../utils/formatters';
import { Clock, CheckCircle2, XCircle, MapPin, Phone, Car } from 'lucide-react';

export function AssistanceHistoryPage() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await assistanceService.getRequests();
        setRequests(Array.isArray(data) ? data : []);
      } catch (e) {
        console.warn(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const filtered = requests.filter(r => {
    if (filter === 'COMPLETED') return r.status === 'COMPLETED';
    if (filter === 'CANCELLED') return r.status === 'CANCELLED';
    return true;
  });

  const tabOptions = [
    { id: 'ALL', label: 'All Requests', count: requests.length },
    { id: 'COMPLETED', label: 'Completed', count: requests.filter(r => r.status === 'COMPLETED').length },
    { id: 'CANCELLED', label: 'Cancelled', count: requests.filter(r => r.status === 'CANCELLED').length }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Assistance History</h1>
          <p className="text-xs text-slate-400">Your past requests.</p>
        </div>

        <Tabs tabs={tabOptions} activeTab={filter} onChange={setFilter} />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Clock className="w-8 h-8" />}
          title="No requests match your filter"
          description="Completed or cancelled roadside assistance jobs will show up here."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(req => (
            <AssistanceCard
              key={req.id}
              request={req}
              onClick={() => setSelectedRequest(req)}
            />
          ))}
        </div>
      )}

      {/* Detailed Request Inspection Drawer */}
      <Drawer
        isOpen={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        title={`Request ${selectedRequest?.request_number || ''}`}
      >
        {selectedRequest && (
          <div className="space-y-6 text-xs text-slate-300">
            <div className="flex items-center justify-between p-3 rounded-xl bg-road-950 border border-slate-800">
              <span className="text-slate-400 uppercase font-bold">Lifecycle Status</span>
              <StatusIndicator status={selectedRequest.status} />
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Problem Details</h4>
              <p className="text-sm font-semibold text-safety-400">{selectedRequest.service_name || selectedRequest.category}</p>
              <p className="text-slate-300 leading-relaxed">{selectedRequest.description}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Location Breakdown</h4>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-safety-400 shrink-0 mt-0.5" />
                <span>{selectedRequest.address}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Mechanic</h4>
              <div className="p-3 rounded-xl bg-road-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-100">{selectedRequest.provider_name || 'No mechanic assigned'}</div>
                  <div className="text-slate-400">{selectedRequest.provider_vehicle}</div>
                </div>
                <span className="font-bold text-emerald-400 text-sm">{formatINR(selectedRequest.amount)}</span>
              </div>
            </div>

            {selectedRequest.status === 'COMPLETED' && <JobPhotos key={selectedRequest.id} job={selectedRequest} />}

            {selectedRequest.rating && (
              <div className="p-3 rounded-xl bg-road-950 border border-slate-800 space-y-1 pt-2">
                <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Your Review</h4>
                <div className="text-amber-400 font-bold">{selectedRequest.rating} ★</div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
