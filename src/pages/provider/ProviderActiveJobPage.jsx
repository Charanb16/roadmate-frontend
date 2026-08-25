import React, { useState, useEffect } from 'react';
import { assistanceService } from '../../services/api/assistanceService';
import { ActiveJobController } from '../../features/providers/ActiveJobController';
import { useNotification } from '../../context/NotificationContext';
import { EmptyState } from '../../components/common/EmptyState';
import { Navigation } from 'lucide-react';

export function ProviderActiveJobPage() {
  const { showToast } = useNotification();
  const [activeJob, setActiveJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const requests = await assistanceService.getRequests();
        const active = requests.find(r => ['ACCEPTED', 'TRAVELLING', 'ARRIVED', 'IN_SERVICE'].includes(r.status));
        setActiveJob(active || requests[0] || null);
      } catch (e) {
        console.warn(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const handleUpdateStatus = async (nextStatus) => {
    if (!activeJob) return;
    try {
      const updated = await assistanceService.updateRequest(activeJob.id, { status: nextStatus });
      setActiveJob(updated);
      showToast(`Status updated to ${nextStatus}`, 'success');
    } catch (e) {
      setActiveJob(prev => ({ ...prev, status: nextStatus }));
      showToast(`Status updated to ${nextStatus}`, 'success');
    }
  };

  const handleComplete = async (jobId, amount) => {
    try {
      await assistanceService.completeRequest(jobId, { amount });
      showToast('Service marked as completed. Earnings credited.', 'success');
      setActiveJob(null);
    } catch (e) {
      showToast('Job completed.', 'success');
      setActiveJob(null);
    }
  };

  if (!activeJob) {
    return (
      <div className="py-12">
        <EmptyState
          icon={<Navigation className="w-8 h-8 text-safety-400" />}
          title="No Active Job Assigned"
          description="New incoming roadside breakdown requests in your coverage area will appear on your dashboard."
        />
      </div>
    );
  }

  return (
    <ActiveJobController
      job={activeJob}
      onUpdateStatus={handleUpdateStatus}
      onCompleteJob={handleComplete}
      isLoading={false}
    />
  );
}
