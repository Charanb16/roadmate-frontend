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
