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
      showToast(`Dispatch status updated to ${newStatus}`, 'info');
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
