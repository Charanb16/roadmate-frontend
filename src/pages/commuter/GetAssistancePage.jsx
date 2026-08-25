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
        description: description || `Roadside assistance for ${selectedProblem?.title}`,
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
