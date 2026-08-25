import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/common/Card';
import { Avatar } from '../../components/common/Avatar';
import { Rating } from '../../components/common/Rating';
import { Badge } from '../../components/common/Badge';
import { ShieldCheck, MapPin, Wrench, Truck, Phone } from 'lucide-react';

export function ProviderProfilePage() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Specialist Profile</h1>
        <p className="text-xs text-slate-400">Public profile displayed to stranded commuters when you are dispatched.</p>
      </div>

      <Card variant="glass" className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 pb-6 border-b border-slate-800">
          <Avatar src={user?.avatar_url} name={user?.full_name || 'Rajesh Kumar'} size="xl" isVerified={true} />
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="text-lg font-bold text-slate-100">{user?.full_name || 'Rajesh Kumar'}</h3>
              <Badge variant="verified" size="xs">
                <ShieldCheck className="w-3 h-3" /> ITI MMV Graduate
              </Badge>
            </div>
            <p className="text-xs text-slate-400">{user?.phone || '+91 98765 43210'}</p>
            <div className="flex items-center justify-center sm:justify-start gap-3 text-xs pt-1">
              <Rating value={4.9} readonly size="sm" showCount count={142} />
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-bold">348 completed jobs</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-1">Mobile Workshop Unit</h4>
            <p className="text-slate-200">Mahindra Bolero Mobile Workshop (AP 31 TV 4410)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-1">Coverage Corridor</h4>
            <p className="text-slate-200">NH-16 Highway, Anandapuram, Tagarapuvalasa & Visakhapatnam City (35 km)</p>
          </div>

          <div>
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-2">Verified Diagnostic Tools</h4>
            <div className="flex flex-wrap gap-2">
              {['Heavy Duty Jumpstart Pack', 'OBD-II Bluetooth Scanner', 'Tubeless Puncture Kit', 'Electric Air Compressor', '5L Emergency Fuel Cans', 'Hydraulic Jack'].map((t, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-road-900 border border-slate-800 text-slate-300">
                  ✓ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
