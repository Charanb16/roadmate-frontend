import { DEMO_MODE } from '../../services/api/client';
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
    email: DEMO_MODE ? 'charan@example.com' : '',
    password: DEMO_MODE ? 'password123' : ''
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

      {DEMO_MODE && (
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
      )}
    </div>
  );
}
