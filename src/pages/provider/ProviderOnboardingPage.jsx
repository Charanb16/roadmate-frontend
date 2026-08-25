import React, { useState } from 'react';
import { OnboardingWizard } from '../../features/providers/OnboardingWizard';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export function ProviderOnboardingPage() {
  const { showToast } = useNotification();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (formData) => {
    setIsSubmitted(true);
    showToast('Application submitted successfully! Fleet operations review pending.', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-2xl font-extrabold text-white">Specialist Credential Verification</h1>
        <p className="text-xs text-slate-400">Join the verified Roadmate fleet with your ITI qualification or proven field expertise.</p>
      </div>

      {isSubmitted ? (
        <Card variant="amber" className="p-8 text-center max-w-lg mx-auto space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-emerald">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">Verification Pending Review</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your ITI Trade Certificate and Mobile Workshop credentials are being verified by our operations officer. You will receive SMS dispatch notifications once activated.
          </p>
        </Card>
      ) : (
        <OnboardingWizard onSubmit={handleSubmit} isLoading={false} />
      )}
    </div>
  );
}
