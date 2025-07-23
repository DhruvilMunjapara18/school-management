// import React from 'react';

// interface InputFieldProps {
//   label?: string;
//   type?: 'text' | 'email' | 'password' | 'checkbox' | 'number';
//   name: string;
//   placeholder: string;
//   className?: string;
//   icon?: string;
//   value?: string;
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const InputField: React.FC<InputFieldProps> = ({
//   label,
//   type = 'text',
//   name,
//   placeholder,
//   className = '',
//   icon,
//   value,
//   onChange,
// }) => {
//   return (
//     <div>
//       {label && (
//         <label htmlFor={name} className="block mb-1 font-medium text-gray-700">
//           {label}
//         </label>
//       )}

//       <div className="flex w-full border py-2 px-2 gap-2 items-center border-gray-300 rounded-md">
//         {icon && <img src={icon} alt="icon" />}
        
//         <input
//           type={type}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           className={`w-full  border-0 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-0 ${className}`}
//         />
//       </div>
//     </div>
//   );
// };

// export default InputField;

import React from "react";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, type = "text", name, placeholder, className = "", icon, ...rest }, ref) => {
    return (
      <div>
        {label && (
          <label htmlFor={name} className="block mb-1 font-medium text-gray-700">
            {label}
          </label>
        )}
        <div className="flex w-full border py-2 px-2 gap-2 items-center border-gray-300 rounded-md">
          {icon && <img src={icon} alt="icon" />}
          <input
            ref={ref} 
            type={type}
            name={name}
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


