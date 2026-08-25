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
