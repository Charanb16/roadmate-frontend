import React, { useEffect, useState } from 'react';
import { providerService } from '../../services/api/providerService';
import { apiError } from '../../services/api/client';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../context/NotificationContext';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { LoadingState } from '../../components/common/LoadingState';

export function ProviderProfilePage() {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    providerService.getMe()
      .then(setProfile)
      .catch((e) => setError(apiError(e)));
  }, []);

  if (error) return <p className="text-sm text-rose-400">{error}</p>;
  if (!profile) return <LoadingState message="Loading profile..." />;

  const set = (key) => (e) => setProfile({ ...profile, [key]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await providerService.updateMe({
        upi_id: profile.upi_id.trim(),
        service_vehicle: profile.service_vehicle,
        experience_years: Number(profile.experience_years) || 0,
        skills: profile.skills.trim()
      });
      setProfile(saved);
      showToast('Profile saved.', 'success');
    } catch (err) {
      showToast(apiError(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-2xl font-extrabold text-white">My profile</h1>
      <Card className="text-sm text-slate-300 space-y-1">
        <p className="font-bold text-white">{user.full_name}</p>
        <p>{user.phone} • {user.email}</p>
        <p>Approval: <b>{profile.verification_status}</b></p>
        <p>
          {profile.completed_jobs} jobs completed •{' '}
          {profile.reviews_count ? `${Number(profile.rating).toFixed(1)} ★ from ${profile.reviews_count} reviews` : 'No reviews yet'}
        </p>
      </Card>
      <Card>
        <form onSubmit={save} className="space-y-4">
          <Input label="UPI ID" placeholder="name@bank" value={profile.upi_id} onChange={set('upi_id')}
                 helperText="Customers pay you directly. Check it carefully." />
          <Input label="Service vehicle" placeholder="e.g. Honda Activa TS09 AB 1234" value={profile.service_vehicle} onChange={set('service_vehicle')} />
          <Input label="Experience (years)" type="number" min="0" max="60" value={profile.experience_years} onChange={set('experience_years')} />
          <Input label="Skills" placeholder="Puncture, battery, chain" value={profile.skills} onChange={set('skills')} helperText="Separate with commas." />
          <Button type="submit" isLoading={saving}>Save</Button>
        </form>
      </Card>
    </div>
  );
}
