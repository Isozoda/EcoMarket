'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../lib/utils';

export const CartDrawer: React.FC = () => {
  const { cartDrawerOpen, setCartDrawerOpen } = useUiStore();
  const { items, updateQty, removeItem, getTotals } = useCart();
  const { subtotal, discount, delivery, total } = getTotals();

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 transition-opacity"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 bottom-0 right-0 w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col select-none"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-2.5 font-extrabold text-slate-800">
                <ShoppingBag size={20} className="text-primary" />
                <span>Сабади харид</span>
                <span className="bg-primary/10 text-primary text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {items.length}
                </span>
              </div>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="p-1.5 hover:bg-slate-200 text-slate-500 rounded-full transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
                  <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                    <ShoppingBag size={40} />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-slate-700 text-sm">Сабади шумо холӣ аст</p>
                    <p className="text-xs text-slate-400 mt-1 max-w-[200px]">Маҳсулотро илова кунед, то онҳо дар ин ҷо пайдо шаванд.</p>
                  </div>
                  <button
                    onClick={() => setCartDrawerOpen(false)}
                    className="mt-2 px-6 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-full text-xs font-bold transition-all duration-200 cursor-pointer"
                  >
                    Ба харид кардан
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 border border-slate-100 rounded-2xl hover:shadow-xs transition-shadow"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl border border-slate-100"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="text-sm font-bold text-slate-800 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-slate-400 hover:text-red-500 p-0.5 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.product.weight} {item.product.unit}
                        </p>
                      </div>
                      
                      {/* Quantity Controls & Price */}
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center bg-slate-100 rounded-full p-0.5">
                          <button
                            onClick={() => updateQty(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50"
                          >
                            <Minus size={10} className="stroke-[2.5]" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-slate-700">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50"
                          >
                            <Plus size={10} className="stroke-[2.5]" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-slate-800">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50 flex flex-col gap-4">
                <div className="flex flex-col gap-2 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Маҳсулотҳо:</span>
                    <span className="font-semibold text-slate-800">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-red-500">
                      <span>Тахфиф:</span>
                      <span className="font-semibold">- {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Таҳвил:</span>
                    <span className="font-semibold text-slate-800">
                      {delivery === 0 ? 'Ройгон' : formatPrice(delivery)}
                    </span>
                  </div>
                  <div className="h-px bg-slate-200 my-1" />
                  <div className="flex justify-between text-base font-bold text-slate-800">
                    <span>Ҷамъ:</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-1">
                  <Link
                    href="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-full py-3 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
                  >
                    <span>Барои расмӣ кардан</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-full py-3 border border-slate-200 hover:bg-white bg-transparent text-slate-700 hover:text-slate-800 rounded-full font-bold text-xs flex items-center justify-center transition-colors text-center"
                  >
                    Нишон додани сабад
                  </Link>
                </div>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
