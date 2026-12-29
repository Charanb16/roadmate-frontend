import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { apiError } from '../../services/api/client';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useNotification } from '../../context/NotificationContext';

export function CommuterProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotification();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    full_name: user.full_name || '',
    phone: user.phone || '',
    emergency_contact: user.emergency_contact || '',
    city: user.city || ''
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      showToast('Profile saved.', 'success');
    } catch (err) {
      showToast(apiError(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-white">My profile</h1>
      <Card>
        <form onSubmit={save} className="space-y-4">
          <Input label="Email" type="email" value={user.email} disabled />
          <Input label="Full name" value={form.full_name} onChange={set('full_name')} />
          <Input label="Mobile" type="tel" required value={form.phone} onChange={set('phone')} />
          <Input label="Emergency contact" type="tel" value={form.emergency_contact} onChange={set('emergency_contact')} />
          <Input label="City" value={form.city} onChange={set('city')} />
          <Button type="submit" isLoading={saving}>Save</Button>
        </form>
      </Card>
    </div>
  );
}
