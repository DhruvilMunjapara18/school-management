import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "calender"
    | "export"
    | "signgoogle";
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  icon,
}) => {
  const baseStyles =
    "px-4 py-2 text-sm font-medium rounded-md focus:outline-none transition-all flex items-center justify-center gap-2";

  const variantStyles = {
   primary: 'bg-[#5C59E8] text-[#ffffff] hover:bg-[#4a47d1] cursor-pointer',
    secondary:
      "bg-[#DEDEFA] text-gray-700 hover:bg-gray-200 border border-gray-300 cursor-pointer",
    danger: "bg-red-600 text-white hover:bg-red-700 cursor-pointer",
    calender: "bg-[#FFFFFF] text-[#667085] cursor-pointer",
    export: "bg-[#DEDEFA] text-[#5C59E8] hover:bg-[#c7c7f0] cursor-pointer",
    signgoogle:
      "bg-[#ffffff] text-[#383E49] py-2 border border-[#D0D5DD] cursor-pointer",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {icon && (
        <span>
          <img src={`${icon}`} />
        </span>
      )}
      {children}
    </button>
  );
};

export default Button;
