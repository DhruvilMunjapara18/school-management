import React from "react";

interface RadioButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const RadioButton = React.forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ label, name, value, checked, onChange, ...rest }, ref) => {
    return (
      <label className="inline-flex items-center space-x-2 text-sm text-[#4D5464]">
        <input
          ref={ref}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="accent-blue-600 
           "
          {...rest}
        />
        <span>{label}</span>
      </label>
    );
  }
);

RadioButton.displayName = "RadioButton";

export default RadioButton;
