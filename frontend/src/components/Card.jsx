import React from 'react'

export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`bg-cloudaudit-surface border border-cloudaudit-border rounded-xl p-5 ${className}`} {...props}>
      {children}
    </div>
  )
}
