import React from 'react'

export default function Button({ 
  children, 
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl border transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 active:bg-blue-800 focus:ring-blue-200',
    secondary: 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200 hover:border-gray-400 active:bg-gray-300 focus:ring-gray-200',
    success: 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 hover:border-emerald-700 active:bg-emerald-800 focus:ring-emerald-200',
    danger: 'bg-red-600 text-white border-red-600 hover:bg-red-700 hover:border-red-700 active:bg-red-800 focus:ring-red-200',
    warning: 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 hover:border-amber-600 active:bg-amber-700 focus:ring-amber-200',
    outline: 'bg-transparent text-blue-600 border-blue-600 hover:bg-blue-50 active:bg-blue-100 focus:ring-blue-200',
    ghost: 'bg-transparent text-gray-600 border-transparent hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-200'
  }

  const sizes = {
    sm: 'text-sm px-3 py-2 gap-2',
    md: 'text-base px-4 py-3 gap-2',
    lg: 'text-lg px-6 py-4 gap-3'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  const loadingSpinner = (
    <svg className="animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  )

  return (
    <button
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${loading ? 'cursor-wait' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {loadingSpinner}
        </span>
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {icon}
        </span>
      )}
      
      <span className={loading ? 'opacity-70' : ''}>
        {children}
      </span>
      
      {!loading && icon && iconPosition === 'right' && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {icon}
        </span>
      )}
    </button>
  )
}

// Optional: Pre-built button variants for common use cases
export function PrimaryButton({ children, ...props }) {
  return <Button variant="primary" {...props}>{children}</Button>
}

export function SecondaryButton({ children, ...props }) {
  return <Button variant="secondary" {...props}>{children}</Button>
}

export function SuccessButton({ children, ...props }) {
  return <Button variant="success" {...props}>{children}</Button>
}

export function DangerButton({ children, ...props }) {
  return <Button variant="danger" {...props}>{children}</Button>
}

export function OutlineButton({ children, ...props }) {
  return <Button variant="outline" {...props}>{children}</Button>
}

// Optional: Button with common icons
export function IconButton({ 
  icon, 
  children, 
  iconPosition = 'left',
  ...props 
}) {
  return (
    <Button icon={icon} iconPosition={iconPosition} {...props}>
      {children}
    </Button>
  )
}