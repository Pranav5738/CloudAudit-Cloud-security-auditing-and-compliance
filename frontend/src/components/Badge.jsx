import React from 'react'

export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-cloudaudit-border text-cloudaudit-muted',
    primary: 'bg-blue-500/10 text-cloudaudit-primary-light',
    success: 'bg-green-500/10 text-cloudaudit-success',
    warning: 'bg-yellow-500/10 text-cloudaudit-warning',
    danger: 'bg-red-500/10 text-cloudaudit-danger',
    info: 'bg-slate-500/10 text-cloudaudit-muted',
  }
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
