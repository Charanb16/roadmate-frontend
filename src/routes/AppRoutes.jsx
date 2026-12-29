import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Layouts
import { CommuterLayout } from '../components/layout/CommuterLayout';
import { ProviderLayout } from '../components/layout/ProviderLayout';
import { AdminLayout } from '../components/layout/AdminLayout';

// Public & Auth Pages
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';

// Commuter Pages
import { CommuterDashboard } from '../pages/commuter/CommuterDashboard';
import { GetAssistancePage } from '../pages/commuter/GetAssistancePage';
import { ActiveAssistancePage } from '../pages/commuter/ActiveAssistancePage';
import { VehiclesPage } from '../pages/commuter/VehiclesPage';
import { AssistanceHistoryPage } from '../pages/commuter/AssistanceHistoryPage';
import { CommuterProfilePage } from '../pages/commuter/CommuterProfilePage';

// Provider Pages
import { ProviderDashboard } from '../pages/provider/ProviderDashboard';
import { ProviderEarningsPage } from '../pages/provider/ProviderEarningsPage';
import { ProviderProfilePage } from '../pages/provider/ProviderProfilePage';

// Admin Pages
import { AdminDashboard } from '../pages/admin/AdminDashboard';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Commuter Experience (Protected) */}
      <Route
        path="/commuter"
        element={
          <ProtectedRoute allowedRoles={['COMMUTER']}>
            <CommuterLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CommuterDashboard />} />
        <Route path="assist" element={<GetAssistancePage />} />
        <Route path="active" element={<ActiveAssistancePage />} />
        <Route path="vehicles" element={<VehiclesPage />} />
        <Route path="history" element={<AssistanceHistoryPage />} />
        <Route path="profile" element={<CommuterProfilePage />} />
      </Route>

      {/* Provider Experience (Protected) */}
      <Route
        path="/provider"
        element={
          <ProtectedRoute allowedRoles={['PROVIDER']}>
            <ProviderLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ProviderDashboard />} />
        <Route path="active" element={<Navigate to="/provider" replace />} />
        <Route path="onboarding" element={<Navigate to="/provider/profile" replace />} />
        <Route path="earnings" element={<ProviderEarningsPage />} />
        <Route path="profile" element={<ProviderProfilePage />} />
      </Route>

      {/* Admin Experience (Protected) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
