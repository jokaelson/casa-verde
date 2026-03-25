import React from 'react';

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const baseStyles = 'px-6 py-3 font-medium rounded transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-brand-yellow text-white hover:opacity-90',
    secondary: 'bg-brand-dark-green text-white hover:bg-[#00361a]',
    outline: 'border-2 border-brand-dark-green text-brand-dark-green hover:bg-brand-dark-green hover:text-white',
    ghost: 'bg-transparent text-brand-text-main hover:text-brand-yellow',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
