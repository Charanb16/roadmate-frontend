import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActiveJob } from '../../context/ActiveJobContext';
import { reviewService } from '../../services/api/reviewService';
import { useNotification } from '../../context/NotificationContext';
import { ActiveAssistanceTracker } from '../../features/assistance/ActiveAssistanceTracker';
import { ReviewModal } from '../../features/assistance/ReviewModal';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { PhoneCall, Navigation } from 'lucide-react';

export function ActiveAssistancePage() {
  const {
    activeRequest,
    specialistLocation,
    etaMinutes,
    travelDistanceKm,
    cancelActiveJob,
    completeActiveJob
  } = useActiveJob();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const handleReviewSubmit = async (reviewData) => {
    setIsSubmittingReview(true);
    try {
      await reviewService.submitReview({
        request_id: activeRequest?.id,
        ...reviewData
      });
      showToast('Thank you for rating your roadside experience!', 'success');
      setIsReviewOpen(false);
    } catch (e) {
      showToast('Review not saved. You can review once the job is completed.', 'error');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (!activeRequest) {
    return (
      <div className="py-12">
        <EmptyState
          icon={<Navigation className="w-8 h-8 text-safety-400" />}
          title="No Active Roadside Request"
          description="You currently don't have any ongoing breakdown assistance in progress."
          actionLabel="Request Assistance"
          onAction={() => navigate('/commuter/assist')}
        />
      </div>
    );
  }

  return (
    <div>
      <ActiveAssistanceTracker
        request={activeRequest}
        specialistLocation={specialistLocation}
        etaMinutes={etaMinutes}
        travelDistanceKm={travelDistanceKm}
        onCancel={(reason) => {
          cancelActiveJob(reason);
          navigate('/commuter');
        }}
        onComplete={() => completeActiveJob(activeRequest.amount)}
        onOpenReview={() => setIsReviewOpen(true)}
      />

      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onSubmit={handleReviewSubmit}
        requestNumber={activeRequest.request_number}
        providerName={activeRequest.provider_name}
        isLoading={isSubmittingReview}
      />
    </div>
  );
}
