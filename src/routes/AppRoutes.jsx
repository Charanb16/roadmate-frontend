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
import { ProviderActiveJobPage } from '../pages/provider/ProviderActiveJobPage';
import { ProviderOnboardingPage } from '../pages/provider/ProviderOnboardingPage';
import { ProviderEarningsPage } from '../pages/provider/ProviderEarningsPage';
import { ProviderRequestsPage } from '../pages/provider/ProviderRequestsPage';
import { ProviderProfilePage } from '../pages/provider/ProviderProfilePage';

// Admin Pages
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminProvidersPage } from '../pages/admin/AdminProvidersPage';
import { AdminRequestsPage } from '../pages/admin/AdminRequestsPage';
import { AdminAnalyticsPage } from '../pages/admin/AdminAnalyticsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';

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
          <ProtectedRoute allowedRoles={['COMMUTER', 'ADMIN']}>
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
          <ProtectedRoute allowedRoles={['PROVIDER', 'ADMIN']}>
            <ProviderLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ProviderDashboard />} />
        <Route path="active" element={<ProviderActiveJobPage />} />
        <Route path="onboarding" element={<ProviderOnboardingPage />} />
        <Route path="earnings" element={<ProviderEarningsPage />} />
        <Route path="requests" element={<ProviderRequestsPage />} />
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
        <Route path="providers" element={<AdminProvidersPage />} />
        <Route path="requests" element={<AdminRequestsPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
