import React from 'react';

export default function InputField({ 
  label, 
  id, 
  error, 
  containerClassName = '', 
  className = '', 
  ...props 
}) {
  return (
    <div className={`flex flex-col gap-1 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-brand-text-sec">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`border ${error ? 'border-red-500 focus:ring-red-500' : 'border-[#ddd] focus:border-brand-yellow focus:ring-brand-yellow'} p-3 rounded font-sans outline-none focus:ring-1 transition-colors ${className}`}
        {...props}
      />
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
