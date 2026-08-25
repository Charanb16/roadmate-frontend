const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. ProviderDashboard.jsx
write('src/pages/provider/ProviderDashboard.jsx', `
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { providerService } from '../../services/api/providerService';
import { assistanceService } from '../../services/api/assistanceService';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { AvailabilityToggle } from '../../features/providers/AvailabilityToggle';
import { IncomingJobAlert } from '../../features/providers/IncomingJobAlert';
import { Rating } from '../../components/common/Rating';
import { formatINR } from '../../utils/formatters';
import {
  DollarSign,
  CheckCircle2,
  Radio,
  Clock,
  Navigation,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export function ProviderDashboard() {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [availability, setAvailability] = useState('AVAILABLE');
  const [activeJob, setActiveJob] = useState(null);
  const [incomingRequest, setIncomingRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const requests = await assistanceService.getRequests();
        const active = requests.find(r => r.status === 'ACCEPTED' || r.status === 'TRAVELLING' || r.status === 'ARRIVED' || r.status === 'IN_SERVICE');
        setActiveJob(active || null);

        if (!active && requests.length > 0) {
          // Set simulated incoming request
          setIncomingRequest(requests[0]);
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const handleAvailabilityChange = async (newStatus) => {
    setAvailability(newStatus);
    try {
      await providerService.updateAvailability(newStatus);
      showToast(\`Dispatch status updated to \${newStatus}\`, 'info');
    } catch (e) {
      showToast('Status updated locally.', 'info');
    }
  };

  const handleAcceptJob = async (reqId) => {
    try {
      await assistanceService.updateRequest(reqId, { status: 'ACCEPTED' });
      showToast('Job Accepted! Navigating to Active Dispatch Controller...', 'success');
      navigate('/provider/active');
    } catch (e) {
      navigate('/provider/active');
    }
  };

  return (
    <div className="space-y-6">
      {/* Availability Status Controller */}
      <AvailabilityToggle
        status={availability}
        onStatusChange={handleAvailabilityChange}
      />

      {/* KPI Metrics Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card variant="default" className="p-4 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Today's Earnings</span>
          <div className="text-xl font-extrabold text-emerald-400">{formatINR(2450)}</div>
          <span className="text-[10px] text-slate-400 font-medium">4 jobs completed today</span>
        </Card>

        <Card variant="default" className="p-4 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Specialist Rating</span>
          <div className="flex items-center gap-1.5 text-xl font-extrabold text-amber-400">
            <span>4.9</span> <Rating value={5} readonly size="sm" />
          </div>
          <span className="text-[10px] text-slate-400 font-medium">142 reviews</span>
        </Card>

        <Card variant="default" className="p-4 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Rescues</span>
          <div className="text-xl font-extrabold text-slate-100">348</div>
          <span className="text-[10px] text-emerald-400 font-medium">100% On-Site Fix</span>
        </Card>

        <Card variant="default" className="p-4 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Trade Credential</span>
          <div className="text-sm font-extrabold text-cyan-400">ITI MMV Verified</div>
          <span className="text-[10px] text-slate-400 font-medium">Mobile Workshop Active</span>
        </Card>
      </div>

      {/* Active Job Alert Banner (if any) */}
      {activeJob ? (
        <Card variant="amber" className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-road-950 rounded-xl text-safety-400 border border-slate-800">
              <Navigation className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold text-safety-400 uppercase tracking-wider">Active Job: {activeJob.status}</span>
              <h4 className="text-base font-bold text-slate-100">{activeJob.service_name} • {activeJob.user_name}</h4>
              <p className="text-xs text-slate-300">{activeJob.address}</p>
            </div>
          </div>
          <Link to="/provider/active">
            <Button variant="safety" size="md">
              Resume Active Job →
            </Button>
          </Link>
        </Card>
      ) : incomingRequest && availability === 'AVAILABLE' ? (
        <IncomingJobAlert
          request={incomingRequest}
          onAccept={handleAcceptJob}
          onDecline={() => setIncomingRequest(null)}
        />
      ) : null}
    </div>
  );
}
`);

// 2. ProviderActiveJobPage.jsx
write('src/pages/provider/ProviderActiveJobPage.jsx', `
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
      showToast(\`Status updated to \${nextStatus}\`, 'success');
    } catch (e) {
      setActiveJob(prev => ({ ...prev, status: nextStatus }));
      showToast(\`Status updated to \${nextStatus}\`, 'success');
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
`);

// 3. ProviderOnboardingPage.jsx
write('src/pages/provider/ProviderOnboardingPage.jsx', `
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
`);

// 4. ProviderEarningsPage.jsx
write('src/pages/provider/ProviderEarningsPage.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { formatINR } from '../../utils/formatters';
import { DollarSign, TrendingUp, Calendar, CreditCard, ArrowUpRight } from 'lucide-react';

export function ProviderEarningsPage() {
  const earningsList = [
    { id: 1, date: '2026-08-25', service: 'Battery Jumpstart & Health Test', customer: 'Charan Reddy', amount: 450, vehicle: 'Hyundai i20' },
    { id: 2, date: '2026-08-25', service: 'Flat Tyre / Tubeless Plug', customer: 'Sanjay Kumar', amount: 350, vehicle: 'Tata Punch' },
    { id: 3, date: '2026-08-24', service: 'Emergency Fuel Delivery (5L)', customer: 'Pooja Varma', amount: 450, vehicle: 'Kia Seltos' },
    { id: 4, date: '2026-08-24', service: 'Hydraulic Flatbed Towing (12 km)', customer: 'Venkatesh Rao', amount: 1200, vehicle: 'Mahindra Scorpio' }
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Earnings & Settlements</h1>
        <p className="text-xs text-slate-400">Direct settlement ledger for completed roadside breakdown services.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="amber" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Total</span>
          <div className="text-2xl font-extrabold text-emerald-400">{formatINR(2450)}</div>
          <span className="text-[11px] text-slate-300">Ready for instant UPI payout</span>
        </Card>

        <Card variant="default" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">This Week's Volume</span>
          <div className="text-2xl font-extrabold text-slate-100">{formatINR(14800)}</div>
          <span className="text-[11px] text-emerald-400">+18% vs last week</span>
        </Card>

        <Card variant="default" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Lifetime Revenue</span>
          <div className="text-2xl font-extrabold text-slate-100">{formatINR(182500)}</div>
          <span className="text-[11px] text-slate-400">348 completed callouts</span>
        </Card>
      </div>

      {/* Completed jobs ledger */}
      <Card variant="default" className="p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Recent Payout Ledger</h3>
        <div className="divide-y divide-slate-800">
          {earningsList.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-xs">
              <div>
                <h5 className="font-bold text-slate-200">{item.service}</h5>
                <p className="text-slate-400">{item.customer} • {item.vehicle}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-extrabold text-emerald-400 block">{formatINR(item.amount)}</span>
                <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
`);

// 5. ProviderRequestsPage.jsx & ProfilePage
write('src/pages/provider/ProviderRequestsPage.jsx', `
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
              onAccept={() => alert(\`Accepted request \${r.request_number}\`)}
              onDecline={() => setRequests(prev => prev.filter(item => item.id !== r.id))}
            />
          ))}
        </div>
      )}
    </div>
  );
}
`);

write('src/pages/provider/ProviderProfilePage.jsx', `
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/common/Card';
import { Avatar } from '../../components/common/Avatar';
import { Rating } from '../../components/common/Rating';
import { Badge } from '../../components/common/Badge';
import { ShieldCheck, MapPin, Wrench, Truck, Phone } from 'lucide-react';

export function ProviderProfilePage() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Specialist Profile</h1>
        <p className="text-xs text-slate-400">Public profile displayed to stranded commuters when you are dispatched.</p>
      </div>

      <Card variant="glass" className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 pb-6 border-b border-slate-800">
          <Avatar src={user?.avatar_url} name={user?.full_name || 'Rajesh Kumar'} size="xl" isVerified={true} />
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="text-lg font-bold text-slate-100">{user?.full_name || 'Rajesh Kumar'}</h3>
              <Badge variant="verified" size="xs">
                <ShieldCheck className="w-3 h-3" /> ITI MMV Graduate
              </Badge>
            </div>
            <p className="text-xs text-slate-400">{user?.phone || '+91 98765 43210'}</p>
            <div className="flex items-center justify-center sm:justify-start gap-3 text-xs pt-1">
              <Rating value={4.9} readonly size="sm" showCount count={142} />
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-bold">348 completed jobs</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-1">Mobile Workshop Unit</h4>
            <p className="text-slate-200">Mahindra Bolero Mobile Workshop (AP 31 TV 4410)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-1">Coverage Corridor</h4>
            <p className="text-slate-200">NH-16 Highway, Anandapuram, Tagarapuvalasa & Visakhapatnam City (35 km)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-2">Verified Diagnostic Tools</h4>
            <div className="flex flex-wrap gap-2">
              {['Heavy Duty Jumpstart Pack', 'OBD-II Bluetooth Scanner', 'Tubeless Puncture Kit', 'Electric Air Compressor', '5L Emergency Fuel Cans', 'Hydraulic Jack'].map((t, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-road-900 border border-slate-800 text-slate-300">
                  ✓ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
`);
