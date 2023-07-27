import React from "react";

const CircularProgress = ({ progress }) => {
  // Calculate the progress in degrees
  const progressInDegrees = (progress / 100) * 360;

  return (
    <div className="relative w-32 h-32">
      {/* Gray circle */}
      <div
        className="absolute top-0 left-0 w-full h-full border rounded-full border-gray-300"
      ></div>

      {/* Blue progress */}
      <div
        className="absolute top-0 left-0 w-full h-full border rounded-full border-blue-500"
        style={{
          clipPath: `polygon(50% 50%, 50% 0, 100% 0, 100% 100%, 0 100%, 0 0, ${
            progressInDegrees <= 180 ? "50%" : "0%"
          } ${progressInDegrees - 180}%, 50% 50%)`,
        }}
      ></div>

      {/* Center text */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-blue-500 font-bold text-xl">
        {progress}%
      </div>
    </div>
  );
};

export default CircularProgress;
