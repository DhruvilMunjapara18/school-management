import React from "react";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      type = "text",
      name,
      placeholder,
      className = "",
      icon,
      onChange,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.value = e.target.value.trim();
      if (onBlur) onBlur(e);
    };

    return (
      <div>
        {label && (
          <label
            htmlFor={name}
            className="block mb-1 font-medium text-gray-700"
          >
            {label}
          </label>
        )}
        <div className="flex w-full border py-2 px-2 gap-2 items-center border-gray-300 rounded-md">
          {icon && <img src={icon} alt="icon" />}
          <input
            ref={ref}
            type={type}
            name={name}
            onChange={onChange}
            onBlur={handleBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            className={`w-full border-0 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 ${className}`}
            {...rest}
          />
        </div>
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
