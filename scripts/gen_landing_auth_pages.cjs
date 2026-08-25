const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. LandingPage.jsx
write('src/pages/LandingPage.jsx', `
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { RoadNetworkVisualizer } from '../components/map/RoadNetworkVisualizer';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ASSISTANCE_CATEGORIES } from '../constants/assistanceTypes';
import {
  Wrench,
  ShieldCheck,
  MapPin,
  PhoneCall,
  Clock,
  Radio,
  Zap,
  Car,
  ChevronRight,
  ArrowRight,
  ShieldAlert,
  Users,
  Compass,
  CheckCircle2
} from 'lucide-react';

export function LandingPage() {
  const { user, role, switchDemoRole } = useAuth();
  const navigate = useNavigate();

  const handleQuickRole = (r) => {
    switchDemoRole(r);
    if (r === 'ADMIN') navigate('/admin');
    else if (r === 'PROVIDER') navigate('/provider');
    else navigate('/commuter');
  };

  return (
    <div className="min-h-screen flex flex-col bg-road-950 text-slate-100 selection:bg-safety-500 selection:text-road-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Glow ambient backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-safety-500/10 blur-[120px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-road-900 border border-slate-800 text-xs font-semibold text-safety-400 shadow-md">
                <span className="w-2 h-2 rounded-full bg-safety-500 animate-ping" />
                <span>On-Demand Roadside Assistance Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Roadside help, wherever the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-safety-400 via-amber-300 to-safety-500">
                  road takes you.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                From city streets to remote highways, Roadmate connects stranded motorists with certified roadside technicians when your journey doesn't go as planned.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link to={user ? '/commuter/assist' : '/register'} className="w-full sm:w-auto">
                  <Button
                    variant="safety"
                    size="lg"
                    className="w-full sm:w-auto text-base px-8 py-4 shadow-glow-amber"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Get Roadside Assistance
                  </Button>
                </Link>

                <Link to="/provider/onboarding" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto text-base px-6 py-4"
                    leftIcon={<ShieldCheck className="w-5 h-5 text-emerald-400" />}
                  >
                    Become a Specialist
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ITI Certified Technicians</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-safety-400" />
                  <span>Beyond City Coverage (35km+)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>15-Min Avg Response</span>
                </div>
              </div>
            </div>

            {/* Right Hero Automotive Interactive Map Surface */}
            <div className="lg:col-span-5">
              <RoadNetworkVisualizer />
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter & Demo Sandbox Banner */}
      <section className="py-6 bg-road-900/60 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="p-2.5 rounded-xl bg-safety-500/10 text-safety-400 border border-safety-500/30">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-100">Live Interactive Portfolio Demo</h4>
              <p className="text-xs text-slate-400">Experience the three dedicated mobility workflows in 1-click:</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            <button
              onClick={() => handleQuickRole('COMMUTER')}
              className="px-4 py-2 rounded-xl bg-safety-500 text-road-950 font-bold text-xs shadow-glow-amber hover:bg-safety-400 transition-colors"
            >
              1. Commuter Breakdown Experience →
            </button>
            <button
              onClick={() => handleQuickRole('PROVIDER')}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-road-950 font-bold text-xs shadow-glow-cyan hover:bg-cyan-400 transition-colors"
            >
              2. Provider Dispatch Center →
            </button>
            <button
              onClick={() => handleQuickRole('ADMIN')}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-glow-rose hover:bg-rose-500 transition-colors"
            >
              3. Fleet Command Room →
            </button>
          </div>
        </div>
      </section>

      {/* How Roadmate Works */}
      <section className="py-20 bg-road-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-safety-400">Streamlined Rescue Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How Roadmate Works</h2>
            <p className="text-sm text-slate-400">
              A rapid 4-step emergency sequence engineered for stressed commuters stranded on unfamiliar roads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: "Tell us what's wrong", desc: 'Pick your vehicle problem from 10 emergency categories or request a full diagnostics inspection.', icon: <Wrench className="w-5 h-5" /> },
              { step: '02', title: 'Share your location', desc: 'Auto-detect coordinates or drop a highway landmark pin with ±10m GPS accuracy.', icon: <MapPin className="w-5 h-5" /> },
              { step: '03', title: 'Specialist dispatched', desc: 'Nearest verified technician accepts and navigates directly to your stranded spot.', icon: <Radio className="w-5 h-5" /> },
              { step: '04', title: 'Get back on the road', desc: 'On-site repair, diagnostic test, or flatbed towing completed with transparent callout rates.', icon: <CheckCircle2 className="w-5 h-5" /> }
            ].map((st) => (
              <Card key={st.step} variant="default" className="p-6 space-y-4 relative overflow-hidden group hover:border-safety-500/50 transition-all">
                <div className="text-3xl font-black text-slate-800 group-hover:text-safety-500/30 transition-colors">
                  {st.step}
                </div>
                <div className="p-3 w-fit rounded-xl bg-road-800 text-safety-400 border border-slate-700">
                  {st.icon}
                </div>
                <h3 className="text-base font-bold text-slate-100">{st.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Assistance Types Grid */}
      <section className="py-20 bg-road-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-safety-400">Comprehensive Solutions</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Specialized Breakdown Services</h2>
            </div>
            <Link to="/commuter/assist" className="text-xs font-bold text-safety-400 hover:underline flex items-center gap-1">
              View All Services →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {ASSISTANCE_CATEGORIES.map((cat) => (
              <Card key={cat.id} variant="default" className="p-4 space-y-2 hover:border-safety-500/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-road-800 text-safety-400 flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-100">{cat.category}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{cat.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Anywhere Assistance (City. Highway. Remote Road.) */}
      <section className="py-20 bg-road-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-road-900 via-road-850 to-road-900 border border-slate-700/80 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-safety-500/10 blur-3xl rounded-full" />

            <div className="max-w-2xl space-y-6">
              <span className="px-3 py-1 rounded-full bg-safety-500/10 border border-safety-500/30 text-safety-400 text-xs font-mono font-bold">
                BEYOND CITY LIMITS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                City. Highway. Remote road.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Most assistance apps fail the moment you leave urban municipal zones. Roadmate is specifically engineered with high-range dispatch radiuses (up to 35 km) to reach stranded motorists on expressways, ghat roads, and isolated interstate corridors.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/commuter/assist">
                  <Button variant="safety" size="lg">
                    Request Emergency Assistance
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
`);

// 2. LoginPage.jsx
write('src/pages/auth/LoginPage.jsx', `
import React from 'react';
import { Link } from 'react-router-dom';
import { LoginForm } from '../../features/auth/LoginForm';
import { Card } from '../../components/common/Card';
import { Wrench } from 'lucide-react';

export function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-road-950 text-slate-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-safety-500 flex items-center justify-center text-road-950 shadow-glow-amber">
            <Wrench className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">ROADMATE</span>
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Sign in to your account</h2>
        <p className="text-xs text-slate-400">Access your saved vehicles, active assistance requests, and service history.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <Card variant="glass" className="p-8 shadow-2xl">
          <LoginForm />
        </Card>

        <p className="mt-6 text-center text-xs text-slate-400">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-safety-400 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
`);

// 3. RegisterPage.jsx
write('src/pages/auth/RegisterPage.jsx', `
import React from 'react';
import { Link } from 'react-router-dom';
import { RegisterForm } from '../../features/auth/RegisterForm';
import { Card } from '../../components/common/Card';
import { Wrench } from 'lucide-react';

export function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-road-950 text-slate-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-safety-500 flex items-center justify-center text-road-950 shadow-glow-amber">
            <Wrench className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">ROADMATE</span>
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Create your account</h2>
        <p className="text-xs text-slate-400">Join Roadmate as a commuter or certified roadside assistance provider.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <Card variant="glass" className="p-8 shadow-2xl">
          <RegisterForm />
        </Card>

        <p className="mt-6 text-center text-xs text-slate-400">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-safety-400 hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
`);
