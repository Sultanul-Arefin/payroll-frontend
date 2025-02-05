import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const accessToken = localStorage.getItem("accessToken");
  const signedUser = JSON.parse(localStorage.getItem("userInfo"));
  const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
  const packageInfo = JSON.parse(localStorage.getItem("packageInfo"));
  // for tellpe 
  // const videoLink = `${process.env.REACT_APP_API_ROOT}/youtube-videos`;
  // for others
  const videoLink = `${process.env.REACT_APP_API_ROOT}/youtube-videos?white_label=1`;
  const [videos, setVideos] = useState(null);
  useEffect(() => {
    fetch(videoLink).then((res) =>
      res.json().then((data) => {
        if(data?.status === "success"){
          setVideos(data?.data)
        }else{
          setVideos(null);
        }
      })
    );
  }, []);
  const authInfo = {
    accessToken,
    signedUser,
    companyInfo,
    packageInfo,
    videoLink,
    videos
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
}
