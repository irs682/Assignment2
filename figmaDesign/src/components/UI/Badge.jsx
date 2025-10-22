import React from 'react'

export default function Badge({ 
  children, 
  variant = 'default',
  size = 'md',
  icon,
  className = ''
}) {
  const baseClasses = 'inline-flex items-center font-medium rounded-full border transition-all duration-200'
  
  const variants = {
    default: 'bg-gray-100 text-gray-700 border-gray-200',
    primary: 'bg-blue-50 text-blue-700 border-blue-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    error: 'bg-red-50 text-red-700 border-red-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    pink: 'bg-pink-50 text-pink-700 border-pink-200',
    dark: 'bg-gray-800 text-gray-100 border-gray-700'
  }

  const sizes = {
    sm: 'text-xs px-2 py-1 gap-1',
    md: 'text-sm px-3 py-1.5 gap-1.5',
    lg: 'text-base px-4 py-2 gap-2'
  }

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  return (
    <span className={`
      ${baseClasses}
      ${variants[variant]}
      ${sizes[size]}
      ${className}
      hover:scale-105 hover:shadow-sm
    `}>
      {icon && (
        <span className={`flex-shrink-0 ${iconSizes[size]}`}>
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}

// Optional: Pre-built badge variants for common use cases
export function SuccessBadge({ children, ...props }) {
  return <Badge variant="success" {...props}>{children}</Badge>
}

export function WarningBadge({ children, ...props }) {
  return <Badge variant="warning" {...props}>{children}</Badge>
}

export function ErrorBadge({ children, ...props }) {
  return <Badge variant="error" {...props}>{children}</Badge>
}

export function PrimaryBadge({ children, ...props }) {
  return <Badge variant="primary" {...props}>{children}</Badge>
}

// Optional: Badge with common icons
export function StatusBadge({ status, ...props }) {
  const statusConfig = {
    active: {
      variant: 'success',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
    pending: {
      variant: 'warning',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    inactive: {
      variant: 'error',
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )
    }
  }

  const config = statusConfig[status] || statusConfig.inactive

  return (
    <Badge variant={config.variant} icon={config.icon} {...props}>
      {status?.charAt(0).toUpperCase() + status?.slice(1)}
    </Badge>
  )
}