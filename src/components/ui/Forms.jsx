import React from 'react';

export default function Forms({ children, onSubmit, className = '', ...props }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className={`flex flex-col gap-4 ${className}`}
      {...props}
    >
      {children}
    </form>
  );
}
