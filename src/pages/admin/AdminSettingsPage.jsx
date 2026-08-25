import React, { useState } from 'react';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useNotification } from '../../context/NotificationContext';
import { Sliders, Shield } from 'lucide-react';

export function AdminSettingsPage() {
  const { showToast } = useNotification();
  const [settings, setSettings] = useState({
    default_coverage_km: 35,
    platform_commission_pct: 12,
    emergency_sla_mins: 15,
    towing_base_rate_inr: 1200
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Platform dispatch parameters saved.', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Platform Configurations</h1>
        <p className="text-xs text-slate-400">Tune highway dispatch radiuses, response SLAs, and base tariff structures.</p>
      </div>

      <Card variant="glass" className="p-6">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Maximum Dispatch Search Radius (Kilometers)"
            type="number"
            value={settings.default_coverage_km}
            onChange={(e) => setSettings({ ...settings, default_coverage_km: parseInt(e.target.value) || 35 })}
            helperText="Default maximum radius for highway emergency matching."
          />

          <Input
            label="Target Arrival Response SLA (Minutes)"
            type="number"
            value={settings.emergency_sla_mins}
            onChange={(e) => setSettings({ ...settings, emergency_sla_mins: parseInt(e.target.value) || 15 })}
          />

          <Input
            label="Platform Service Commission (%)"
            type="number"
            value={settings.platform_commission_pct}
            onChange={(e) => setSettings({ ...settings, platform_commission_pct: parseInt(e.target.value) || 12 })}
          />

          <Input
            label="Flatbed Towing Base Callout Tariff (₹)"
            type="number"
            value={settings.towing_base_rate_inr}
            onChange={(e) => setSettings({ ...settings, towing_base_rate_inr: parseInt(e.target.value) || 1200 })}
          />

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <Button type="submit" variant="primary">
              Save Platform Settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
