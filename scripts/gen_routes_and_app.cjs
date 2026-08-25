const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. ProtectedRoute.jsx
write('src/routes/ProtectedRoute.jsx', `
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoadingState } from '../components/common/LoadingState';

export function ProtectedRoute({ children, allowedRoles }) {
  const { user, role, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingState message="Authenticating session with Roadmate API..." />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // If authenticated but wrong role, route to their designated role dashboard
    if (role === 'ADMIN') return <Navigate to="/admin" replace />;
    if (role === 'PROVIDER') return <Navigate to="/provider" replace />;
    return <Navigate to="/commuter" replace />;
  }

  return children;
}
`);

// 2. AppRoutes.jsx
write('src/routes/AppRoutes.jsx', `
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
`);

// 3. App.jsx
write('src/App.jsx', `
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ActiveJobProvider } from './context/ActiveJobContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ActiveJobProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ActiveJobProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
`);

// 4. main.jsx
write('src/main.jsx', `
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`);
