import React from 'react'
import Select from 'react-select'

interface OptionType {
    label: string;
    value: string;
}
interface SelectFieldProps {
    label?: string;
    options: OptionType[];
    placeholder?: string;
    value?: OptionType | null;

}
const SelectField: React.FC<SelectFieldProps> = ({
    label,
    options,
    placeholder,
    value


}) => {
    return (
        <>
            <div className='w-full '>
                {label && <label className='block text-sm font-medium text-gray-700 mb-1'></label>}
                <Select
                    options={options}
                    className='react-select-container'
                    classNamePrefix='react-select'
                    placeholder={placeholder}
                    value={value}
                />
            </div>
        </>
    )
}

export default SelectField
