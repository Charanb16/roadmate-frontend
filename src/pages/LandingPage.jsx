import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { serviceService } from '../services/api/serviceService';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { formatINR } from '../utils/formatters';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  ['Tell us the problem', 'Pick your two-wheeler and what went wrong. You see the price before you book.'],
  ['Share your location', 'The nearest free mechanic within 8 km gets your request.'],
  ['Check who arrives', 'Give your 4-digit code only to the mechanic who reaches you.'],
  ['Pay the fixed price', 'Pay the mechanic by UPI or cash. Parts cost extra only if fitted, at listed prices.']
];

export function LandingPage() {
  const { user, role } = useAuth();
  const [services, setServices] = useState([]);

  useEffect(() => {
    serviceService.getServices().then(setServices).catch(() => {});
  }, []);

  const home = role === 'ADMIN' ? '/admin' : role === 'PROVIDER' ? '/provider' : '/commuter/assist';

  return (
    <div className="min-h-screen flex flex-col bg-road-950 text-slate-100">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-14">
        <section className="text-center space-y-5">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Two-wheeler stuck? <span className="text-safety-400">A mechanic comes to you.</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            Roadside repair for scooters and motorcycles, at a fixed price you see before booking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to={user ? home : '/register'}>
              <Button variant="safety" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                {user && role !== 'COMMUTER' ? 'Open dashboard' : 'Get roadside help'}
              </Button>
            </Link>
            {!user && (
              <Link to="/register?role=PROVIDER">
                <Button variant="outline" size="lg">Join as a mechanic</Button>
              </Link>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map(([title, text], i) => (
            <Card key={title} className="space-y-2">
              <p className="text-2xl font-black text-safety-500/60">{i + 1}</p>
              <h2 className="text-base font-bold">{title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{text}</p>
            </Card>
          ))}
        </section>

        {services.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold">Prices</h2>
            <Card className="divide-y divide-slate-800 py-1">
              {services.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span>{s.name}</span>
                  <span className="font-bold">{formatINR(Number(s.base_price))}</span>
                </div>
              ))}
            </Card>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
