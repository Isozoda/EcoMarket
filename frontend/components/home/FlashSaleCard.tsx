'use client';

import React from 'react';
import Link from 'next/link';
import { MOCK_PRODUCTS } from '../../services/mockData';
import Timer from '../ui/Timer';
import { formatPrice } from '../../lib/utils';
import useCart from '../../hooks/useCart';
import { toast } from 'react-hot-toast';

interface FlashSaleCardProps {
  showHeader?: boolean;
}

export const FlashSaleCard: React.FC<FlashSaleCardProps> = ({ showHeader = true }) => {
  const { addItem } = useCart();
  
  // Chakka product is prod-7
  const flashSaleProduct = MOCK_PRODUCTS.find(p => p.slug === 'chakka') || MOCK_PRODUCTS[6];
  
  // Simulating ending in 8 hours from now
  const endsAtDate = new Date();
  endsAtDate.setHours(endsAtDate.getHours() + 8);
  endsAtDate.setMinutes(endsAtDate.getMinutes() + 42);
  endsAtDate.setSeconds(19);

  const handleBuy = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(flashSaleProduct, 1);
    toast.success(`${flashSaleProduct.name} ба сабад илова шуд!`);
  };

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow select-none flex flex-col justify-between h-full gap-4 relative">
      
      {/* Title Header */}
      {showHeader && (
        <div className="flex items-center justify-between border-b border-slate-50 pb-3">
          <h3 className="font-black text-slate-800 text-sm uppercase tracking-wide">Тахфифҳои рӯз</h3>
          <Link href="/catalog?category=discount" className="text-xs font-bold text-primary hover:text-primary-700 transition-colors">
            Ҳамааш
          </Link>
        </div>
      )}

      {/* Main product display */}
      <div className="flex flex-col items-center text-center gap-3">
        
        {/* Discount Badge & Image */}
        <div className="relative w-full flex justify-center">
          <span className="absolute left-0 top-0 bg-red-500 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase z-10">
            -20%
          </span>
          <div className="w-[140px] h-[140px] relative rounded-2xl overflow-hidden select-none">
            <img
              src={flashSaleProduct.image}
              alt={flashSaleProduct.name}
              className="w-full h-full object-cover transform hover:scale-103 transition-transform"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-0.5 items-center mt-1">
          <h4 className="font-black text-sm text-slate-800">
            {flashSaleProduct.name}
          </h4>
          <span className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">
            {flashSaleProduct.weight} {flashSaleProduct.unit}
          </span>
          
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-slate-400 line-through font-semibold">
              {formatPrice(flashSaleProduct.originalPrice || 10.00)}
            </span>
            <span className="text-base font-black text-primary">
              {formatPrice(flashSaleProduct.price)}
            </span>
          </div>
        </div>

      </div>

      {/* Timer and Action Button */}
      <div className="flex flex-col items-center gap-3 bg-slate-50 p-4 rounded-3xl border border-slate-100/50 mt-1">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Анҷом ёфта мешавад:
        </span>
        <Timer endsAt={endsAtDate.toISOString()} />
        <button
          onClick={handleBuy}
          className="w-full mt-1 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-xl font-bold text-xs shadow-md shadow-primary-50 transition-all duration-200 cursor-pointer text-center select-none"
        >
          Харидан
        </button>
      </div>

    </div>
  );
};
export default FlashSaleCard;
