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
        message={`Are you sure you want to remove ${deletingVehicle?.make} ${deletingVehicle?.model} (${deletingVehicle?.registration_number})?`}
        confirmText="Delete"
        isDanger={true}
        onConfirm={handleDelete}
      />
    </div>
  );
}
