import React from 'react';
import Select from 'react-select';

interface OptionType {
  label: string | number;
  value: string | number;
}

interface SelectFieldProps {
  label?: string;
  options: OptionType[];
  placeholder?: string;
  value?: OptionType | null;
  onChange: (value: OptionType | null) => void;
  name?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  options,
  placeholder,
  value,
  onChange,
  name,
}) => {
  return (
    <div className='w-full'>
      {label && (
        <label className='block text-sm font-medium text-gray-700 mb-1'>
          {label}
        </label>
      )}
      <Select
        name={name}
        options={options}
        className='react-select-container'
        classNamePrefix='react-select'
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SelectField;
