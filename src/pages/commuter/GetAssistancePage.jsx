import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehicleService } from '../../services/api/vehicleService';
import { assistanceService } from '../../services/api/assistanceService';
import { apiError } from '../../services/api/client';
import { useNotification } from '../../context/NotificationContext';
import { Step1Vehicle } from '../../features/assistance/Step1Vehicle';
import { Step2Problem } from '../../features/assistance/Step2Problem';
import { Step3Describe } from '../../features/assistance/Step3Describe';
import { Step4Location } from '../../features/assistance/Step4Location';
import { VehicleFormModal } from '../../features/vehicles/VehicleFormModal';
import { LoadingState } from '../../components/common/LoadingState';

export function GetAssistancePage() {
  const navigate = useNavigate();
  const { showToast } = useNotification();

  const [step, setStep] = useState(1);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState({
    latitude: 17.4483,
    longitude: 78.3915,
    address: '',
    accuracy: null,
    confirmed: false
  });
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
      showToast(apiError(e), 'error');
    }
  };

  const handleConfirmRequest = async () => {
    setIsSubmitting(true);
    try {
      await assistanceService.createRequest({
        vehicle: selectedVehicle?.id,
        service: selectedProblem?.id,
        description: description || `Roadside assistance for ${selectedProblem?.title}`,
        latitude: location.latitude,
        longitude: location.longitude,
        address: location.address || 'Pinned location'
      });
      showToast('Request sent.', 'success');
      navigate('/commuter/active');
    } catch (e) {
      showToast(apiError(e), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingState message="Loading..." />;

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
          onNext={handleConfirmRequest}
          isSubmitting={isSubmitting}
          problem={selectedProblem}
          onBack={() => setStep(3)}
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
