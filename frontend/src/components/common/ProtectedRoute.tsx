import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Rol } from '../../api/auth.api';
import { useAuth } from '../../context/AuthContext';

interface Props {
  children: React.ReactNode;
  roles?: Rol[];
}

export const ProtectedRoute: React.FC<Props> = ({ children, roles }) => {
  const { usuario, isAuthorized } = useAuth();
  const location = useLocation();

  if (!usuario) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !isAuthorized(roles)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
