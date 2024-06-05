import React, { createContext } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const accessToken = localStorage.getItem("accessToken");
  const signedUser = JSON.parse(localStorage.getItem("userInfo"));
  const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
  const packageInfo = JSON.parse(localStorage.getItem("packageInfo"));
  const authInfo = {
    accessToken,
    signedUser,
    companyInfo,
    packageInfo,
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
}
