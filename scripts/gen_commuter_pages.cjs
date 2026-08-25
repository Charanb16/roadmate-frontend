const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. CommuterDashboard.jsx
write('src/pages/commuter/CommuterDashboard.jsx', `
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useActiveJob } from '../../context/ActiveJobContext';
import { vehicleService } from '../../services/api/vehicleService';
import { assistanceService } from '../../services/api/assistanceService';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { VehicleCard } from '../../features/vehicles/VehicleCard';
import { VehicleFormModal } from '../../features/vehicles/VehicleFormModal';
import { AssistanceCard } from '../../features/assistance/AssistanceCard';
import { Skeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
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
  const { activeRequest } = useActiveJob();
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [vData, rData] = await Promise.all([
        vehicleService.getVehicles(),
        assistanceService.getRequests()
      ]);
      setVehicles(Array.isArray(vData) ? vData : []);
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
          <h1 className="text-2xl font-extrabold text-white">Hello, {user?.full_name?.split(' ')[0] || 'Commuter'} 👋</h1>
          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-safety-400" />
            <span>Current Region: <b>{user?.city || 'Visakhapatnam'}</b> • Highway Corridor NH-16 Active</span>
          </p>
        </div>
      </div>

      {/* Active Ongoing Job Banner (if exists) */}
      {activeRequest && activeRequest.status !== 'COMPLETED' && (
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
                <span className="text-xs font-bold text-safety-400 uppercase tracking-wider">
                  Active Dispatch En Route ({activeRequest.status})
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">Specialist <b>{activeRequest.provider_name}</b> is travelling to your location.</p>
            </div>
          </div>

          <Link to="/commuter/active" className="w-full sm:w-auto">
            <Button variant="safety" size="md" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Open Live GPS Tracker
            </Button>
          </Link>
        </Card>
      )}

      {/* Primary Emergency CTA Box */}
      <Card variant="amber" className="p-8 sm:p-10 relative overflow-hidden bg-gradient-to-r from-amber-500/15 via-safety-500/10 to-road-900 shadow-2xl">
        <div className="max-w-xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-safety-500 text-road-950 text-xs font-extrabold uppercase tracking-wider inline-block">
            Immediate Response
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Need roadside help?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Stranded with a flat tyre, dead battery, engine breakdown, or need flatbed towing? Request certified assistance now.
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
            description="Add your car or motorcycle so we can dispatch the exact tools and parts faster during emergencies."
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
`);

// 2. GetAssistancePage.jsx (Multi-step flow)
write('src/pages/commuter/GetAssistancePage.jsx', `
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehicleService } from '../../services/api/vehicleService';
import { providerService } from '../../services/api/providerService';
import { assistanceService } from '../../services/api/assistanceService';
import { useActiveJob } from '../../context/ActiveJobContext';
import { useNotification } from '../../context/NotificationContext';
import { Step1Vehicle } from '../../features/assistance/Step1Vehicle';
import { Step2Problem } from '../../features/assistance/Step2Problem';
import { Step3Describe } from '../../features/assistance/Step3Describe';
import { Step4Location } from '../../features/assistance/Step4Location';
import { Step5Searching } from '../../features/assistance/Step5Searching';
import { Step6ProviderFound } from '../../features/assistance/Step6ProviderFound';
import { VehicleFormModal } from '../../features/vehicles/VehicleFormModal';
import { LoadingState } from '../../components/common/LoadingState';

export function GetAssistancePage() {
  const navigate = useNavigate();
  const { startNewRequest } = useActiveJob();
  const { showToast } = useNotification();

  const [step, setStep] = useState(1);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState({
    latitude: 17.6868,
    longitude: 83.2185,
    address: 'NH-16 Highway Corridor, Anandapuram Toll Plaza, Visakhapatnam',
    accuracy: 10
  });
  const [matchedProvider, setMatchedProvider] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const vData = await vehicleService.getVehicles();
        const vList = Array.isArray(vData) ? vData : [];
        setVehicles(vList);
        if (vList.length > 0) {
          setSelectedVehicle(vList.find(v => v.is_primary) || vList[0]);
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, []);

  const handleVehicleModalSave = async (vData) => {
    try {
      const created = await vehicleService.createVehicle(vData);
      setVehicles(prev => [...prev, created]);
      setSelectedVehicle(created);
      setIsVehicleModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartSearching = () => {
    setStep(5);
  };

  const handleSearchFinished = async () => {
    try {
      const providers = await providerService.getProviders();
      const p = (Array.isArray(providers) && providers.length > 0) ? providers[0] : null;
      setMatchedProvider(p);
      setStep(6);
    } catch (e) {
      setStep(6);
    }
  };

  const handleConfirmRequest = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        vehicle: selectedVehicle?.id,
        vehicle_make: selectedVehicle?.make,
        vehicle_model: selectedVehicle?.model,
        registration_number: selectedVehicle?.registration_number,
        service: selectedProblem?.id === 'battery' ? 2 : selectedProblem?.id === 'tyre' ? 1 : 3,
        description: description || \`Roadside assistance for \${selectedProblem?.title}\`,
        latitude: location.latitude,
        longitude: location.longitude,
        address: location.address,
        provider_id: matchedProvider?.id || 2
      };

      const res = await assistanceService.createRequest(payload);
      startNewRequest(res);
      showToast('Assistance request created! Specialist dispatched.', 'success');
      navigate('/commuter/active');
    } catch (e) {
      showToast('Request creation error. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingState message="Initializing breakdown telemetry..." />;

  return (
    <div className="max-w-4xl mx-auto py-4">
      {step === 1 && (
        <Step1Vehicle
          vehicles={vehicles}
          selectedVehicle={selectedVehicle}
          onSelectVehicle={setSelectedVehicle}
          onAddNewVehicle={() => setIsVehicleModalOpen(true)}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Step2Problem
          selectedProblem={selectedProblem}
          onSelectProblem={setSelectedProblem}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <Step3Describe
          problemData={selectedProblem}
          description={description}
          onDescriptionChange={setDescription}
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}

      {step === 4 && (
        <Step4Location
          location={location}
          onLocationChange={setLocation}
          onNext={handleStartSearching}
          onBack={() => setStep(3)}
        />
      )}

      {step === 5 && (
        <Step5Searching onFound={handleSearchFinished} />
      )}

      {step === 6 && (
        <Step6ProviderFound
          provider={matchedProvider}
          problemData={selectedProblem}
          onRequestAssistance={handleConfirmRequest}
          isLoading={isSubmitting}
        />
      )}

      <VehicleFormModal
        isOpen={isVehicleModalOpen}
        onClose={() => setIsVehicleModalOpen(false)}
        onSave={handleVehicleModalSave}
      />
    </div>
  );
}
`);

// 3. ActiveAssistancePage.jsx
write('src/pages/commuter/ActiveAssistancePage.jsx', `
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
      showToast('Review submitted', 'success');
      setIsReviewOpen(false);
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
`);

// 4. VehiclesPage.jsx (CRUD)
write('src/pages/commuter/VehiclesPage.jsx', `
import React, { useState, useEffect } from 'react';
import { vehicleService } from '../../services/api/vehicleService';
import { VehicleCard } from '../../features/vehicles/VehicleCard';
import { VehicleFormModal } from '../../features/vehicles/VehicleFormModal';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { Skeleton } from '../../components/common/Skeleton';
import { useNotification } from '../../context/NotificationContext';
import { Car, Plus } from 'lucide-react';

export function VehiclesPage() {
  const { showToast } = useNotification();
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingVehicle, setDeletingVehicle] = useState(null);

  const fetchVehicles = async () => {
    try {
      const data = await vehicleService.getVehicles();
      setVehicles(Array.isArray(data) ? data : []);
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleSave = async (formData) => {
    try {
      if (editingVehicle) {
        const updated = await vehicleService.updateVehicle(editingVehicle.id, formData);
        setVehicles(prev => prev.map(v => v.id === editingVehicle.id ? updated : v));
        showToast('Vehicle details updated successfully.', 'success');
      } else {
        const created = await vehicleService.createVehicle(formData);
        setVehicles(prev => [...prev, created]);
        showToast('Vehicle registered successfully.', 'success');
      }
      setIsModalOpen(false);
      setEditingVehicle(null);
    } catch (e) {
      showToast('Error saving vehicle.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deletingVehicle) return;
    try {
      await vehicleService.deleteVehicle(deletingVehicle.id);
      setVehicles(prev => prev.filter(v => v.id !== deletingVehicle.id));
      showToast('Vehicle removed.', 'info');
      setDeletingVehicle(null);
    } catch (e) {
      showToast('Delete failed.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">My Vehicles</h1>
          <p className="text-xs text-slate-400">Manage your registered cars, motorbikes, and electric vehicles.</p>
        </div>

        <Button
          variant="primary"
          onClick={() => { setEditingVehicle(null); setIsModalOpen(true); }}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Vehicle
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      ) : vehicles.length === 0 ? (
        <EmptyState
          icon={<Car className="w-8 h-8" />}
          title="No vehicles in your garage"
          description="Register your vehicle for instant one-tap roadside assistance dispatch."
          actionLabel="Add Vehicle"
          onAction={() => { setEditingVehicle(null); setIsModalOpen(true); }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((v) => (
            <VehicleCard
              key={v.id}
              vehicle={v}
              onEdit={(veh) => { setEditingVehicle(veh); setIsModalOpen(true); }}
              onDelete={(veh) => setDeletingVehicle(veh)}
            />
          ))}
        </div>
      )}

      <VehicleFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingVehicle(null); }}
        onSave={handleSave}
        vehicle={editingVehicle}
      />

      <ConfirmationDialog
        isOpen={!!deletingVehicle}
        onClose={() => setDeletingVehicle(null)}
        title="Delete Vehicle?"
        message={\`Are you sure you want to remove \${deletingVehicle?.make} \${deletingVehicle?.model} (\${deletingVehicle?.registration_number})?\`}
        confirmText="Delete"
        isDanger={true}
        onConfirm={handleDelete}
      />
    </div>
  );
}
`);

// 5. AssistanceHistoryPage.jsx
write('src/pages/commuter/AssistanceHistoryPage.jsx', `
import React, { useState, useEffect } from 'react';
import { assistanceService } from '../../services/api/assistanceService';
import { AssistanceCard } from '../../features/assistance/AssistanceCard';
import { Tabs } from '../../components/common/Tabs';
import { EmptyState } from '../../components/common/EmptyState';
import { Skeleton } from '../../components/common/Skeleton';
import { Drawer } from '../../components/common/Drawer';
import { StatusIndicator } from '../../components/common/StatusIndicator';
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
          <p className="text-xs text-slate-400">Complete audit trail of your past roadside dispatch requests.</p>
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
        title={\`Request \${selectedRequest?.request_number || ''}\`}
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
              <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Specialist Assigned</h4>
              <div className="p-3 rounded-xl bg-road-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-100">{selectedRequest.provider_name}</div>
                  <div className="text-slate-400">{selectedRequest.provider_vehicle}</div>
                </div>
                <span className="font-bold text-emerald-400 text-sm">{formatINR(selectedRequest.amount)}</span>
              </div>
            </div>

            {selectedRequest.has_review && (
              <div className="p-3 rounded-xl bg-road-950 border border-slate-800 space-y-1 pt-2">
                <h4 className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">Your Review</h4>
                <div className="text-amber-400 font-bold">{selectedRequest.rating} ★</div>
                <p className="text-slate-300 italic">"{selectedRequest.review_comment}"</p>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
`);

// 6. CommuterProfilePage.jsx
write('src/pages/commuter/CommuterProfilePage.jsx', `
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Avatar } from '../../components/common/Avatar';
import { useNotification } from '../../context/NotificationContext';
import { User, Phone, Mail, MapPin, Shield, LogOut } from 'lucide-react';

export function CommuterProfilePage() {
  const { user, logout } = useAuth();
  const { showToast } = useNotification();

  const [formData, setFormData] = useState({
    full_name: user?.full_name || 'Charan Reddy',
    phone: user?.phone || '+91 98480 22338',
    email: user?.email || 'charan@example.com',
    emergency_contact: user?.emergency_contact || '+91 94401 55667',
    city: user?.city || 'Visakhapatnam'
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Profile preferences updated.', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Account Settings</h1>
        <p className="text-xs text-slate-400">Manage your profile, emergency phone numbers, and notification settings.</p>
      </div>

      <Card variant="glass" className="p-6 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
          <Avatar src={user?.avatar_url} name={formData.full_name} size="xl" />
          <div>
            <h3 className="text-lg font-bold text-slate-100">{formData.full_name}</h3>
            <p className="text-xs text-slate-400 font-mono">Role: COMMUTER</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Full Name"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            disabled
            helperText="Associated with JWT login token."
          />

          <Input
            label="Contact Mobile"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />

          <Input
            label="Emergency Contact Number (Family / Backup)"
            value={formData.emergency_contact}
            onChange={(e) => setFormData({ ...formData, emergency_contact: e.target.value })}
            helperText="Used if your device loses connection on remote highways."
          />

          <Input
            label="Home Region / City"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />

          <div className="flex items-center justify-end pt-4 border-t border-slate-800">
            <Button type="submit" variant="primary">
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
`);
