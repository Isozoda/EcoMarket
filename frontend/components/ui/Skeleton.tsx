import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`animate-pulse bg-slate-200 rounded-2xl ${className}`} />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm flex flex-col gap-3">
      {/* Image space */}
      <Skeleton className="w-full aspect-square rounded-2xl" />
      {/* Badges/Rating space */}
      <Skeleton className="w-2/3 h-4" />
      {/* Title space */}
      <Skeleton className="w-full h-5" />
      <Skeleton className="w-1/2 h-3" />
      {/* Price + Buy Button space */}
      <div className="flex items-center justify-between mt-2">
        <Skeleton className="w-20 h-6" />
        <Skeleton className="w-10 h-10 rounded-full" />
      </div>
    </div>
  );
};

export const HeroBannerSkeleton: React.FC = () => {
  return (
    <div className="w-full h-[320px] md:h-[420px] rounded-[32px] bg-white border border-slate-100 p-8 flex items-center justify-between">
      <div className="flex flex-col gap-4 w-1/2">
        <Skeleton className="w-3/4 h-8" />
        <Skeleton className="w-full h-12" />
        <Skeleton className="w-1/3 h-10 rounded-full" />
      </div>
      <Skeleton className="w-1/3 aspect-square rounded-3xl" />
    </div>
  );
};

export const CategoryIconSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-2">
      <Skeleton className="w-20 h-20 rounded-full" />
      <Skeleton className="w-14 h-4" />
    </div>
  );
};
