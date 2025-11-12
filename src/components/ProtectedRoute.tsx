import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

interface Props {
  children: React.ReactNode;
  roles?: string[];
}

const ProtectedRoute = ({ children, roles }: Props): React.ReactElement => {
  const { token, user } = useContext(AuthContext);

  // Not logged in → go to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If specific roles are required → check user.roles array
  if (roles && user && user.roles) {
    const hasRole = roles.some(r => user.roles?.includes(r));
    if (!hasRole) {
      return <Navigate to="/" replace />;
    }
  }

  // Valid → show page
  return <>{children}</>;
};

export default ProtectedRoute;
