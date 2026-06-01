'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../lib/utils';
import useCart from '../../hooks/useCart';
import useFavorites from '../../hooks/useFavorites';
import StarRating from '../ui/StarRating';
import Badge from '../ui/Badge';
import { toast } from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showBadge = true }) => {
  const { items, addItem, updateQty } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const cartItem = items.find((item) => item.product.id === product.id);
  const isInCart = !!cartItem;
  const isFav = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    toast.success(`${product.name} ба сабад илова шуд!`);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
    if (!isFav) {
      toast.success(`${product.name} ба дӯстдоштаҳо илова шуд!`, { icon: '❤️' });
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartItem) {
      const step = product.unit === 'кг' ? 0.5 : 1;
      updateQty(product.id, parseFloat((cartItem.quantity - step).toFixed(2)));
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartItem) {
      const step = product.unit === 'кг' ? 0.5 : 1;
      updateQty(product.id, parseFloat((cartItem.quantity + step).toFixed(2)));
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-[28px] border border-slate-100 p-4 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between select-none"
    >
      
      {/* Image & Action Badges */}
      <div className="relative w-full aspect-square bg-slate-50/50 rounded-2xl overflow-hidden mb-3">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
          />
        </Link>

        {/* Badges Container */}
        {showBadge && (
          <div className="absolute top-2 left-2 flex flex-col gap-1.5 z-10">
            {product.originalPrice && product.discountPercent && (
              <Badge type="discount" content={`-${product.discountPercent}%`} />
            )}
            {product.isFresh && (
              <Badge type="fresh" content="Тоза" />
            )}
            {product.isNew && (
              <Badge type="new" content="New" />
            )}
          </div>
        )}

        {/* Favorite Heart Toggle */}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-xs text-slate-400 hover:text-red-500 hover:bg-white hover:scale-110 active:scale-95 transition-all shadow-xs cursor-pointer z-10"
        >
          <Heart size={16} className={isFav ? 'fill-red-500 text-red-500' : 'stroke-[2.2]'} />
        </button>
      </div>

      {/* Info Details */}
      <div className="flex-1 flex flex-col gap-0.5">
        
        {/* Name */}
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="font-extrabold text-sm text-slate-800 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Weight */}
        <span className="text-[11px] text-slate-400 font-bold uppercase mt-0.5">
          {product.weight} {product.unit}
        </span>

      </div>

      {/* Pricing & Add to Cart */}
      <div className="flex items-center justify-between mt-3 gap-2">
        <div className="flex flex-col">
          <span className="text-sm font-black text-slate-800">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[10px] text-slate-400 font-bold line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Dynamic Cart Control */}
        <div className="flex items-center gap-1.5">
          {isInCart ? (
            <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl p-0.5 shadow-xs">
              <button
                onClick={handleDecrement}
                className="w-6.5 h-6.5 rounded-lg bg-white flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-xs hover:bg-slate-100 cursor-pointer focus:outline-none"
              >
                <Minus size={10} className="stroke-[2.5]" />
              </button>
              <span className="w-6 text-center text-xs font-black text-slate-800">
                {cartItem.quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="w-6.5 h-6.5 rounded-lg bg-white flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-xs hover:bg-slate-100 cursor-pointer focus:outline-none"
              >
                <Plus size={10} className="stroke-[2.5]" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={handleAddToCart}
                className="w-8 h-8 rounded-lg bg-[#EBF7EE] text-primary hover:bg-[#C7EACF]/50 flex items-center justify-center transition-all cursor-pointer focus:outline-none"
                title="Илова ба сабад"
              >
                <ShoppingBag size={14} className="stroke-[2.2]" />
              </button>
              <button
                onClick={handleAddToCart}
                className="w-8 h-8 rounded-lg bg-primary text-white hover:bg-primary-700 flex items-center justify-center transition-all cursor-pointer focus:outline-none shadow-sm shadow-primary-200"
              >
                <Plus size={16} className="stroke-[2.5]" />
              </button>
            </>
          )}
        </div>
      </div>

    </motion.div>
  );
};
export default ProductCard;
