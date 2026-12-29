import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  const [params] = useSearchParams();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: params.get('role') === 'PROVIDER' ? 'PROVIDER' : 'COMMUTER'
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
      if (user.role === 'PROVIDER') navigate('/provider/profile');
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
          label="Mobile number"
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
            { id: 'COMMUTER', name: 'Customer (I need roadside help)' },
            { id: 'PROVIDER', name: 'Mechanic (I repair two-wheelers)' }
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
