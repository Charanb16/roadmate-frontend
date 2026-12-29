import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { vehicleService } from '../../services/api/vehicleService';
import { assistanceService } from '../../services/api/assistanceService';
import { StatusIndicator } from '../../components/common/StatusIndicator';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { VehicleCard } from '../../features/vehicles/VehicleCard';
import { VehicleFormModal } from '../../features/vehicles/VehicleFormModal';
import { AssistanceCard } from '../../features/assistance/AssistanceCard';
import { Skeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { isOpen } from '../../utils/job';
import {
  PhoneCall,
  Plus,
  Car,
  Clock,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Radio,
  ArrowRight
} from 'lucide-react';

export function CommuterDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [activeRequest, setActiveRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [vData, rData] = await Promise.all([
        vehicleService.getVehicles(),
        assistanceService.getRequests()
      ]);
      setVehicles(Array.isArray(vData) ? vData : []);
      setActiveRequest((Array.isArray(rData) && rData.find(isOpen)) || null);
      setRecentRequests(Array.isArray(rData) ? rData.slice(0, 3) : []);
    } catch (e) {
      console.warn('Dashboard data fetch fallback', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddVehicle = async (data) => {
    try {
      const newV = await vehicleService.createVehicle(data);
      setVehicles(prev => [...prev, newV]);
      setIsVehicleModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Greeting & Location */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Hello, {user?.full_name?.split(' ')[0] || 'there'} 👋</h1>
        </div>
      </div>

      {/* Active Ongoing Job Banner (if exists) */}
      {activeRequest && (
        <Card variant="amber" className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-road-950 text-safety-400 border border-slate-800">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
                  {activeRequest.request_number}
                </span>
                <StatusIndicator status={activeRequest.status} />
              </div>
              <p className="text-xs text-slate-300 mt-1">{activeRequest.service_name}</p>
            </div>
          </div>

          <Link to="/commuter/active" className="w-full sm:w-auto">
            <Button variant="safety" size="md" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Track request
            </Button>
          </Link>
        </Card>
      )}

      {/* Primary Emergency CTA Box */}
      <Card variant="amber" className="p-8 sm:p-10 relative overflow-hidden bg-gradient-to-r from-amber-500/15 via-safety-500/10 to-road-900 shadow-2xl">
        <div className="max-w-xl space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Need roadside help?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Puncture, dead battery or won't start? A nearby mechanic comes to you at a fixed price.
          </p>

          <div className="pt-2">
            <Link to="/commuter/assist">
              <Button
                variant="safety"
                size="lg"
                className="text-base px-8 py-4 shadow-glow-amber text-road-950 font-black"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Get Assistance Now
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* My Vehicles Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5 text-safety-400" />
            <h3 className="text-lg font-bold text-slate-100">My Registered Vehicles</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsVehicleModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Vehicle
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        ) : vehicles.length === 0 ? (
          <EmptyState
            icon={<Car className="w-8 h-8" />}
            title="No vehicles added yet"
            description="Add your car or motorcycle so the mechanic knows what to bring."
            actionLabel="Register Vehicle"
            onAction={() => setIsVehicleModalOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>

      {/* Recent Assistance History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-slate-100">Recent Assistance Requests</h3>
          </div>
          <Link to="/commuter/history" className="text-xs font-semibold text-safety-400 hover:underline">
            View All History →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </div>
        ) : recentRequests.length === 0 ? (
          <EmptyState
            icon={<Clock className="w-8 h-8" />}
            title="No recent requests"
            description="Your completed and past roadside assistance requests will be listed here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentRequests.map((req) => (
              <AssistanceCard
                key={req.id}
                request={req}
                onClick={() => navigate('/commuter/history')}
              />
            ))}
          </div>
        )}
      </div>

      <VehicleFormModal
        isOpen={isVehicleModalOpen}
        onClose={() => setIsVehicleModalOpen(false)}
        onSave={handleAddVehicle}
      />
    </div>
  );
}
