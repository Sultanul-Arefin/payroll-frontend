import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "src/app/context/AuthProvider";

const PrivateRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  const location = useLocation();
  if (!accessToken) {
    // Redirect to sign-in page with the current location state for potential redirection back after login
    return <Navigate to="/sign-in" state={{ from: location }} />;
  }

  // If accessToken is available, render the children components
  return children;
};

export default PrivateRoute;
