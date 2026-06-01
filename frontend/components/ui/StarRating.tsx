import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: number;
  className?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  count,
  size = 16,
  className,
}) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className={cn('flex items-center gap-1 text-amber-400 select-none', className)}>
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const isFilled = i < fullStars || (i === fullStars && hasHalf);
          return (
            <Star
              key={i}
              size={size}
              className={cn('stroke-[2]', {
                'fill-amber-400 text-amber-400': isFilled,
                'text-slate-200 fill-slate-200': !isFilled,
              })}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-slate-800 ml-1">
        {rating.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="text-xs text-slate-400 font-medium">
          ({count})
        </span>
      )}
    </div>
  );
};
export default StarRating;
