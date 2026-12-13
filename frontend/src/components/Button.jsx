import React from 'react'

export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  const variants = {
    primary: 'bg-cloudaudit-primary text-white hover:bg-blue-600',
    danger: 'border border-cloudaudit-danger text-cloudaudit-danger hover:bg-cloudaudit-danger hover:text-white',
    ghost: 'text-cloudaudit-muted hover:text-cloudaudit-text',
    outline: 'border border-cloudaudit-border-light text-cloudaudit-text hover:border-cloudaudit-primary',
  }
  
  return (
    <button
      className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
