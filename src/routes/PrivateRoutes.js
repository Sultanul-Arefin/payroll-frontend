import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "src/app/context/AuthProvider";

const PrivateRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  return accessToken ? children : <Navigate to="/sign-in" />;
};

export default PrivateRoute;
