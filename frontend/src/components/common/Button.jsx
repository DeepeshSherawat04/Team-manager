// Button.jsx
import React from 'react';

const PRIMARY_COLOR = '#162c24';
const PRIMARY_HOVER = '#1f4035';

const variants = {
  primary: {
    className: 'text-white shadow-sm hover:opacity-90 active:scale-[0.98]',
    style: { backgroundColor: PRIMARY_COLOR },
    focusClass: 'focus:ring-2 focus:ring-offset-2 focus:ring-green-900',
  },
  secondary: {
    className:
      'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 active:scale-[0.98]',
    style: {},
    focusClass: 'focus:ring-2 focus:ring-offset-2 focus:ring-gray-300',
  },
  danger: {
    className:
      'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]',
    style: {},
    focusClass: 'focus:ring-2 focus:ring-offset-2 focus:ring-red-500',
  },
  ghost: {
    className:
      'text-gray-600 hover:bg-gray-100 active:scale-[0.98]',
    style: {},
    focusClass: 'focus:ring-2 focus:ring-offset-2 focus:ring-gray-300',
  },
};

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  size = 'md',
}) => {
  const v = variants[variant] || variants.primary;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={v.style}
      className={`
        inline-flex items-center justify-center gap-1.5
        ${sizeClasses[size] || sizeClasses.md}
        rounded-lg font-medium
        transition-all duration-150
        focus:outline-none ${v.focusClass}
        ${v.className}
        ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer'}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;