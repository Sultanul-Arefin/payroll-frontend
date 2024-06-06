import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const accessToken = localStorage.getItem("accessToken");
  const location = useLocation();
  if (!accessToken) {
    return <Navigate to="/sign-in" state={{ from: location }} />;
  }
  return children;
};

export default PrivateRoute;
