import React from 'react'

const variants = {
  default: 'bg-surface border-surface/50',
  elevated: 'bg-surface border-surface/50 shadow-lg',
}

function Card({ children, variant = 'default', className = '', ...props }) {
  return (
    <div
      className={`
        rounded-lg border
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card