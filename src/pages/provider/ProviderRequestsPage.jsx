import React, { useState, useEffect } from 'react';
import { assistanceService } from '../../services/api/assistanceService';
import { IncomingJobAlert } from '../../features/providers/IncomingJobAlert';
import { EmptyState } from '../../components/common/EmptyState';
import { Radio } from 'lucide-react';

export function ProviderRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Nearby Requests Queue</h1>
        <p className="text-xs text-slate-400">Available roadside breakdown signals within your 35 km coverage corridor.</p>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          icon={<Radio className="w-8 h-8 text-safety-400" />}
          title="No pending requests nearby"
          description="Stay online to automatically receive emergency dispatch alerts as soon as a commuter requests help."
        />
      ) : (
        <div className="space-y-4">
          {requests.map(r => (
            <IncomingJobAlert
              key={r.id}
              request={r}
              onAccept={() => alert(`Accepted request ${r.request_number}`)}
              onDecline={() => setRequests(prev => prev.filter(item => item.id !== r.id))}
            />
          ))}
        </div>
      )}
    </div>
  );
}
