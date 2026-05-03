import React from 'react';
import { Navigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

const ProtectedRoute = ({ children, requireSetup = false }) => {
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const user = useUserStore((state) => state.user);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // For account setup page, user must have just registered (no firstName)
  if (requireSetup && user && user.firstName) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default ProtectedRoute;
