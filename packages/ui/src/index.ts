import React from 'react';

// Button component
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-blue-500',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-blue-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return React.createElement('button', { className: classes, ...props }, children);
};

// Input component
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return React.createElement(
    'div',
    { className: 'mb-4' },
    label && React.createElement(
      'label',
      { className: 'block text-sm font-medium text-gray-700 mb-1' },
      label
    ),
    React.createElement('input', {
      className: `w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${error ? 'border-red-500' : ''} ${className}`,
      ...props
    }),
    error && React.createElement(
      'p',
      { className: 'mt-1 text-sm text-red-600' },
      error
    )
  );
};

// Card components
export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return React.createElement(
    'div',
    { className: `bg-white rounded-lg shadow-md border border-gray-200 ${className}` },
    children
  );
};

export const CardHeader: React.FC<CardProps> = ({ children, className = '' }) => {
  return React.createElement(
    'div',
    { className: `px-6 py-4 border-b border-gray-200 ${className}` },
    children
  );
};

export const CardContent: React.FC<CardProps> = ({ children, className = '' }) => {
  return React.createElement(
    'div',
    { className: `px-6 py-4 ${className}` },
    children
  );
};

export const CardFooter: React.FC<CardProps> = ({ children, className = '' }) => {
  return React.createElement(
    'div',
    { className: `px-6 py-4 border-t border-gray-200 ${className}` },
    children
  );
};

// Loading Spinner component
export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return React.createElement(
    'div',
    { className: `${sizes[size]} animate-spin rounded-full border-2 border-gray-300 border-t-blue-600` }
  );
};

// Badge component
export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const variants = {
    primary: 'bg-blue-100 text-blue-800',
    secondary: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
  };

  return React.createElement(
    'span',
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`
    },
    children
  );
};