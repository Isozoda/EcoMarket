import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  type: 'discount' | 'fresh' | 'new' | 'custom';
  content: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, content, className }) => {
  return (
    <span
      className={cn(
        'px-2.5 py-1 text-[10px] font-bold uppercase rounded-full select-none shadow-sm',
        {
          'bg-red-500 text-white': type === 'discount',
          'bg-primary text-white': type === 'fresh',
          'bg-blue-600 text-white': type === 'new',
          'bg-slate-200 text-slate-700': type === 'custom',
        },
        className
      )}
    >
      {content}
    </span>
  );
};
export default Badge;
