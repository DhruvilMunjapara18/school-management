import React from "react";

interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const TextareaField: React.FC<TextareaFieldProps> = ({
  label,
  error,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 font-medium text-gray-700">{label}</label>
      )}
 <textarea
        className={`w-full px-3 py-2 rounded-md border transition-all duration-200
          ${error ? "border-red-500" : "border-gray-300"}
          focus:outline-none focus:border-blue-500 focus:ring-0 focus:ring-blue-500
        `}
        {...props}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default TextareaField;
