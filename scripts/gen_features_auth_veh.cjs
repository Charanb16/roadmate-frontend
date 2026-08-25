const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. LoginForm.jsx
write('src/features/auth/LoginForm.jsx', `
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Alert } from '../../components/common/Alert';
import { parseApiErrors } from '../../utils/validators';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

export function LoginForm() {
  const { login, switchDemoRole } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: 'charan@example.com',
    password: 'password123'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    try {
      const user = await login(formData);
      if (user.role === 'ADMIN') navigate('/admin');
      else if (user.role === 'PROVIDER') navigate('/provider');
      else navigate('/commuter');
    } catch (err) {
      setErrors(parseApiErrors(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoQuickLogin = (role) => {
    switchDemoRole(role);
    if (role === 'ADMIN') navigate('/admin');
    else if (role === 'PROVIDER') navigate('/provider');
    else navigate('/commuter');
  };

  return (
    <div className="w-full space-y-6">
      {errors.general && <Alert variant="error">{errors.general}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          required
          placeholder="your.email@domain.com"
          leftIcon={<Mail className="w-4 h-4" />}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          required
          placeholder="••••••••"
          leftIcon={<Lock className="w-4 h-4" />}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full mt-2"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Sign In to Roadmate
        </Button>
      </form>

      {/* Quick Role Fillers for Demonstrators */}
      <div className="pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-400 text-center mb-3 font-medium">Quick Demo Sign-In (1-Click):</p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleDemoQuickLogin('COMMUTER')}
            className="p-2 rounded-xl bg-road-900 hover:bg-road-800 border border-slate-800 text-xs font-semibold text-safety-400 text-center transition-colors"
          >
            Commuter
          </button>
          <button
            type="button"
            onClick={() => handleDemoQuickLogin('PROVIDER')}
            className="p-2 rounded-xl bg-road-900 hover:bg-road-800 border border-slate-800 text-xs font-semibold text-cyan-400 text-center transition-colors"
          >
            Provider
          </button>
          <button
            type="button"
            onClick={() => handleDemoQuickLogin('ADMIN')}
            className="p-2 rounded-xl bg-road-900 hover:bg-road-800 border border-slate-800 text-xs font-semibold text-rose-400 text-center transition-colors"
          >
            Admin
          </button>
        </div>
      </div>
    </div>
  );
}
`);

// 2. RegisterForm.jsx
write('src/features/auth/RegisterForm.jsx', `
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Button } from '../../components/common/Button';
import { Alert } from '../../components/common/Alert';
import { parseApiErrors, isValidPhone } from '../../utils/validators';
import { Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';

export function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: 'COMMUTER'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!isValidPhone(formData.phone)) {
      setErrors({ phone: 'Enter a valid 10-digit mobile number.' });
      return;
    }

    setIsLoading(true);
    try {
      const user = await register(formData);
      if (user.role === 'PROVIDER') navigate('/provider/onboarding');
      else navigate('/commuter');
    } catch (err) {
      setErrors(parseApiErrors(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      {errors.general && <Alert variant="error">{errors.general}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          required
          placeholder="e.g. Charan Reddy"
          leftIcon={<User className="w-4 h-4" />}
          value={formData.full_name}
          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          error={errors.full_name}
        />

        <Input
          label="Email Address"
          type="email"
          required
          placeholder="your.email@domain.com"
          leftIcon={<Mail className="w-4 h-4" />}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
        />

        <Input
          label="Mobile Phone (for SMS / Callout)"
          type="tel"
          required
          placeholder="9876543210"
          leftIcon={<Phone className="w-4 h-4" />}
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          error={errors.phone}
        />

        <Select
          label="I am registering as"
          required
          options={[
            { id: 'COMMUTER', name: 'Commuter / Motorist (Need Roadside Assistance)' },
            { id: 'PROVIDER', name: 'Roadside Specialist / Mechanic / Tow Operator' }
          ]}
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          placeholder=""
        />

        <Input
          label="Create Password"
          type="password"
          required
          placeholder="Minimum 8 characters"
          leftIcon={<Lock className="w-4 h-4" />}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full mt-2"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Create Roadmate Account
        </Button>
      </form>
    </div>
  );
}
`);

// 3. VehicleCard.jsx
write('src/features/vehicles/VehicleCard.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { formatRegNumber } from '../../utils/formatters';
import { Car, Zap, Bike, Truck, ShieldCheck, MoreVertical, Edit2, Trash2 } from 'lucide-react';

export function VehicleCard({ vehicle, onEdit, onDelete, onSelect, isSelected = false }) {
  const getVehicleIcon = () => {
    switch (vehicle.vehicle_type) {
      case 'ev': return <Zap className="w-6 h-6 text-cyan-400" />;
      case 'motorcycle': return <Bike className="w-6 h-6 text-amber-400" />;
      case 'commercial': return <Truck className="w-6 h-6 text-emerald-400" />;
      default: return <Car className="w-6 h-6 text-safety-400" />;
    }
  };

  return (
    <Card
      variant={isSelected ? 'amber' : 'default'}
      className={\`relative transition-all \${onSelect ? 'cursor-pointer hover:border-safety-500/60' : ''}\`}
      onClick={() => onSelect && onSelect(vehicle)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-road-800/90 border border-slate-700/60">
            {getVehicleIcon()}
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-100">{vehicle.make} {vehicle.model}</h4>
            <span className="font-mono text-xs text-safety-400 font-bold bg-road-950 px-2 py-0.5 rounded border border-slate-800 inline-block mt-0.5">
              {formatRegNumber(vehicle.registration_number)}
            </span>
          </div>
        </div>

        {vehicle.is_primary && (
          <Badge variant="verified" size="xs">
            <ShieldCheck className="w-3 h-3" /> Primary
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span>{vehicle.year}</span>
          <span>•</span>
          <span className="uppercase font-semibold text-slate-300">{vehicle.fuel_type}</span>
          {vehicle.color && (
            <>
              <span>•</span>
              <span>{vehicle.color}</span>
            </>
          )}
        </div>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                onClick={(e) => { e.stopPropagation(); onEdit(vehicle); }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-road-800"
                title="Edit Vehicle"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(vehicle); }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-road-800"
                title="Delete Vehicle"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
`);

// 4. VehicleFormModal.jsx
write('src/features/vehicles/VehicleFormModal.jsx', `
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
    vehicle_type: 'hatchback',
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
        vehicle_type: vehicle.vehicle_type || 'hatchback',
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
        vehicle_type: 'hatchback',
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

    if (!formData.make.trim()) newErrors.make = 'Make is required (e.g. Hyundai).';
    if (!formData.model.trim()) newErrors.model = 'Model is required (e.g. i20).';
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
            placeholder="e.g. Tata, Hyundai"
            value={formData.make}
            onChange={(e) => setFormData({ ...formData, make: e.target.value })}
            error={errors.make}
          />
          <Input
            label="Model"
            required
            placeholder="e.g. Nexon, i20"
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
`);
