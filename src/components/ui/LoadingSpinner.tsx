import React from "react";

interface LoadingSpinnerProps {
  text?: string;
  size?: number; 
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  text = "Loading...",
  size = 20,
  className = "",
}) => {
  return (
    <div className={`flex justify-center items-center gap-2 ${className}`}>
      <div
        className="border-3 border-gray-600 border-t-transparent rounded-full animate-spin"
        style={{ width: size, height: size }}
      />
      <span className="text-lg text-gray-500">{text}</span>
    </div>
  );
};

export default LoadingSpinner;
