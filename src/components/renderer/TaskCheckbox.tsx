import React from 'react';

interface CustomInputProps {
  type?: string;
  checked?: boolean;
  [key: string]: any;
}

export const CustomInput: React.FC<CustomInputProps> = ({ type, checked, ...props }) => {
  if (type === 'checkbox') {
    return (
      <input
        type="checkbox"
        checked={checked}
        readOnly
        className="mr-2 rounded border-[#2A2A2E] text-blue-500 focus:ring-blue-500 accent-blue-500 h-3.5 w-3.5 align-middle cursor-default"
        {...props}
      />
    );
  }
  return <input type={type} {...props} />;
};
