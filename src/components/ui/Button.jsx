import React from 'react'

const variants = {
  primary: 'bg-primary hover:bg-primary/90 text-white border-primary',
  secondary: 'bg-surface hover:bg-surface/80 text-text-primary border-surface',
  outline: 'bg-transparent hover:bg-surface/50 text-text-primary border-surface',
  destructive: 'bg-red-600 hover:bg-red-700 text-white border-red-600',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg border font-medium
        transition-colors duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-primary/50
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button