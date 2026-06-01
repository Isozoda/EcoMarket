'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useCart from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';
import { Trash2, Heart, RefreshCw, ShoppingBag, ArrowRight, X, Percent, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function CartPage() {
  const router = useRouter();
  const { items, coupon, updateQty, removeItem, clear, applyCoupon, removeCoupon, getTotals } = useCart();
  const { subtotal, discount, delivery, total } = getTotals();

  const [promoCode, setPromoCode] = useState('');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;

    const success = applyCoupon(promoCode);
    if (success) {
      toast.success('Промокод бо муваффақият қабул шуд!');
      setPromoCode('');
    } else {
      toast.error('Промокод ёфт нашуд ё мӯҳлаташ гузаштааст.');
    }
  };

  const handleClearCart = () => {
    if (confirm('Оё мехоҳед тамоми маҳсулотро аз сабад тоза кунед?')) {
      clear();
      toast.success('Сабад тоза карда шуд.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400 gap-5 select-none text-center">
        <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-300">
          <ShoppingBag size={48} />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="font-extrabold text-slate-700 text-lg">Сабади шумо холӣ аст</h2>
          <p className="text-xs text-slate-400 max-w-[260px] mx-auto">Лутфан ба саҳифаи каталог гузаред ва маҳсулоти лозимаро илова кунед.</p>
        </div>
        <Link
          href="/catalog"
          className="px-8 py-3 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200"
        >
          Баргаштан ба каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      
      {/* Title */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Сабад</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Сабади харид
        </h1>
      </div>

      {/* Cart Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Left Side: Items Table list */}
        <div className="flex-1 w-full flex flex-col gap-4">
          
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">Маҳсулотҳо ({items.length})</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => toast('Маҳсулот нигоҳ дошта шуд!', { icon: '❤️' })}
                className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-primary cursor-pointer transition-colors"
              >
                <Heart size={14} />
                <span>Нигоҳ доштан</span>
              </button>
              <div className="w-px h-3 bg-slate-200" />
              <button
                onClick={handleClearCart}
                className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-500 cursor-pointer transition-colors"
              >
                <Trash2 size={14} />
                <span>Тоза кардан</span>
              </button>
            </div>
          </div>

          {/* Items Row list */}
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between bg-white border border-slate-100 p-4 rounded-3xl gap-4 hover:shadow-xs transition-shadow"
              >
                
                {/* Image + Info */}
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-2xl border border-slate-100"
                  />
                  <div className="flex flex-col">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-bold text-sm text-slate-800 hover:text-primary transition-colors line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <span className="text-xs text-slate-400 font-semibold uppercase mt-0.5">
                      {item.product.weight} {item.product.unit}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-xs text-slate-400 font-semibold">Нарх</span>
                    <span className="text-sm font-bold text-slate-800 mt-0.5">
                      {formatPrice(item.product.price)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-start sm:items-center">
                    <span className="text-xs text-slate-400 font-semibold pl-1.5 hidden sm:inline">Миқдор</span>
                    <div className="flex items-center bg-slate-100 rounded-full p-0.5 mt-0.5">
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - (item.product.unit === 'кг' ? 0.5 : 1))}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 focus:outline-none"
                      >
                        —
                      </button>
                      <span className="w-9 text-center text-xs font-extrabold text-slate-700">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + (item.product.unit === 'кг' ? 0.5 : 1))}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 focus:outline-none"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total Sum */}
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-400 font-semibold">Ҷамъ</span>
                    <span className="text-sm font-extrabold text-slate-800 mt-0.5">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-2 text-slate-300 hover:text-red-500 rounded-full transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>

                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Right Side: Total Summary & Promocodes */}
        <div className="w-full lg:w-[350px] flex flex-col gap-4">
          
          {/* Promo code form */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-3">
            <h3 className="font-extrabold text-slate-800 text-sm pl-1">Промокод доред?</h3>
            
            {coupon ? (
              <div className="flex items-center justify-between bg-primary-50 text-primary border border-primary-100 p-3 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Percent size={16} />
                  <div className="flex flex-col">
                    <span className="text-xs font-extrabold">{coupon.code}</span>
                    <span className="text-[10px] opacity-80">{coupon.description}</span>
                  </div>
                </div>
                <button onClick={removeCoupon} className="p-1 hover:bg-primary-100 rounded-full transition-colors cursor-pointer text-primary">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Промокод (мас. ECOM10)"
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-700 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer select-none"
                >
                  Қабул
                </button>
              </form>
            )}
          </div>

          {/* Totals Summary billing */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col gap-4">
            <h3 className="font-extrabold text-slate-800 text-sm pl-1 border-b border-slate-50 pb-2">Ҳисоби заказ</h3>
            
            <div className="flex flex-col gap-2.5 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Маҳсулотҳо:</span>
                <span className="font-extrabold text-slate-800">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500">
                  <span>Тахфиф:</span>
                  <span className="font-extrabold">- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Таҳвил:</span>
                <span className="font-extrabold text-slate-800">
                  {delivery === 0 ? 'Ройгон' : formatPrice(delivery)}
                </span>
              </div>
              
              <div className="h-px bg-slate-100 my-2" />
              
              <div className="flex justify-between text-sm font-extrabold text-slate-800">
                <span>Ҷамъ:</span>
                <span className="text-primary text-base">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={() => router.push('/checkout')}
              className="w-full py-3.5 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200 cursor-pointer text-center mt-2"
            >
              <span>Барои расмӣ кардан</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
