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
