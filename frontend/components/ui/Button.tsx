import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = 'primary', size = 'md', loading, icon, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer active:scale-98 disabled:opacity-50 disabled:pointer-events-none select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
          {
            // Variants
            'bg-primary text-white hover:bg-primary-700 shadow-sm shadow-primary-100': variant === 'primary',
            'bg-slate-100 text-slate-800 hover:bg-slate-200': variant === 'secondary',
            'border-2 border-slate-200 text-slate-700 bg-transparent hover:bg-slate-50 hover:border-slate-300': variant === 'outline',
            'text-slate-600 hover:bg-slate-50': variant === 'ghost',
            'bg-red-600 text-white hover:bg-red-700': variant === 'danger',

            // Sizes
            'px-4 py-1.5 text-xs font-semibold': size === 'sm',
            'px-6 py-2.5 text-sm font-semibold': size === 'md',
            'px-8 py-3.5 text-base font-semibold': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && icon && <span className="mr-2">{icon}</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
