import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Button } from '../../components/common/Button';
import { VEHICLE_TYPES, FUEL_TYPES } from '../../constants/vehicleTypes';
import { isValidRegNumber } from '../../utils/validators';

export function VehicleFormModal({ isOpen, onClose, onSave, vehicle = null, isLoading = false }) {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: 2023,
    registration_number: '',
    vehicle_type: 'motorcycle',
    fuel_type: 'PETROL',
    color: '',
    is_primary: false
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (vehicle) {
      setFormData({
        make: vehicle.make || '',
        model: vehicle.model || '',
        year: vehicle.year || 2023,
        registration_number: vehicle.registration_number || '',
        vehicle_type: vehicle.vehicle_type || 'motorcycle',
        fuel_type: vehicle.fuel_type || 'PETROL',
        color: vehicle.color || '',
        is_primary: !!vehicle.is_primary
      });
    } else {
      setFormData({
        make: '',
        model: '',
        year: new Date().getFullYear(),
        registration_number: '',
        vehicle_type: 'motorcycle',
        fuel_type: 'PETROL',
        color: '',
        is_primary: false
      });
    }
    setErrors({});
  }, [vehicle, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.make.trim()) newErrors.make = 'Make is required (e.g. Honda).';
    if (!formData.model.trim()) newErrors.model = 'Model is required (e.g. Activa).';
    if (!isValidRegNumber(formData.registration_number)) {
      newErrors.registration_number = 'Enter a valid registration number (e.g. AP 31 CD 8421).';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(formData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={vehicle ? 'Edit Vehicle' : 'Add Vehicle'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Make"
            required
            placeholder="e.g. Honda, TVS"
            value={formData.make}
            onChange={(e) => setFormData({ ...formData, make: e.target.value })}
            error={errors.make}
          />
          <Input
            label="Model"
            required
            placeholder="e.g. Activa, Jupiter"
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            error={errors.model}
          />
        </div>

        <Input
          label="Registration Number"
          required
          placeholder="e.g. AP 31 CD 8421"
          value={formData.registration_number}
          onChange={(e) => setFormData({ ...formData, registration_number: e.target.value.toUpperCase() })}
          error={errors.registration_number}
          helperText="Format: AP 31 AB 1234 or DL 01 A 1234"
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Vehicle Category"
            options={VEHICLE_TYPES}
            value={formData.vehicle_type}
            onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
          />
          <Select
            label="Fuel / Propulsion"
            options={FUEL_TYPES}
            value={formData.fuel_type}
            onChange={(e) => setFormData({ ...formData, fuel_type: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Manufacturing Year"
            type="number"
            min="1990"
            max={new Date().getFullYear() + 1}
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) || 2023 })}
          />
          <Input
            label="Color (Optional)"
            placeholder="e.g. White, Grey"
            value={formData.color}
            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
          />
        </div>

        <label className="flex items-center gap-2 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.is_primary}
            onChange={(e) => setFormData({ ...formData, is_primary: e.target.checked })}
            className="w-4 h-4 rounded text-safety-500 bg-road-800 border-slate-700 focus:ring-safety-500"
          />
          <span className="text-xs text-slate-300 font-semibold">Set as primary vehicle for rapid assistance</span>
        </label>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {vehicle ? 'Save Changes' : 'Register Vehicle'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
