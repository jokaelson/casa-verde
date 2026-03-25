import React from 'react';

export default function Checkbox({ id, label, className = '', containerClassName = '', ...props }) {
  return (
    <div className={`flex items-center gap-2 ${containerClassName}`}>
      <input 
        type="checkbox" 
        id={id} 
        className={`w-4 h-4 text-brand-yellow bg-gray-100 border-gray-300 rounded focus:ring-brand-yellow focus:ring-2 cursor-pointer ${className}`}
        {...props} 
      />
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-brand-text-main cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
}
