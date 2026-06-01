'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Leaf, Search, Heart, ShoppingBag, User, User as UserIcon, Menu, ChevronDown, ShoppingCart } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useUiStore } from '../../store/uiStore';
import useCart from '../../hooks/useCart';
import useFavorites from '../../hooks/useFavorites';
import { formatPrice } from '../../lib/utils';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { Product } from '../../types';

export const Header: React.FC = () => {
  const router = useRouter();
  const { user } = useAuthStore();
  const { setSidebarOpen, setCartDrawerOpen } = useUiStore();
  const { itemCount, getTotals } = useCart();
  const { favoriteCount } = useFavorites();
  const { total } = getTotals();

  // Search autocomplete state
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = MOCK_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      router.push(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSelectSuggestion = (product: Product) => {
    setSearchQuery('');
    setShowSuggestions(false);
    router.push(`/product/${product.slug}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm select-none">
      <div className="max-w-[96%] mx-auto px-6 h-[76px] flex items-center justify-between gap-6">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 w-[230px] group">
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary transition-transform group-hover:scale-105">
            <path d="M20 3C10.6 3 3 10.6 3 20s7.6 17 17 17 17-7.6 17-17S29.4 3 20 3z" fill="currentColor" opacity="0.15"/>
            <path d="M20 6c0 0-8 4-8 12 0 4 2 7 5 9 0-3 1-6 3-8-1 3-1 6 0 8 1-1 2-4 2-7 2 1 3 4 3 7 3-2 5-5 5-9 0-8-10-12-10-12z" fill="currentColor"/>
          </svg>
          <div>
            <div className="text-[22px] font-black text-gray-900 leading-none tracking-tight">
              ЭКО МАРКЕТ
            </div>
            <div className="text-[11px] text-gray-400 font-normal mt-0.5">
              Маҳсулоти табиӣ барои ҳар як хона.
            </div>
          </div>
        </Link>

        {/* SEARCH */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex relative flex-1 max-w-2xl" ref={suggestionRef}>
          <div className="w-full flex items-center h-11 border border-gray-200 rounded-xl overflow-hidden hover:border-primary transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
            <button type="button" className="flex items-center gap-1.5 h-full px-4 bg-gray-50 border-r border-gray-200 text-sm text-gray-600 font-medium whitespace-nowrap hover:bg-gray-100 shrink-0">
              Ҳамаи категорияҳо
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Ҷустуҷӯи маҳсулот..."
              className="flex-1 h-full px-4 text-sm outline-none bg-white text-gray-700 placeholder:text-gray-400 font-semibold"
            />
            <button type="submit" className="h-full px-7 bg-primary text-white text-sm font-semibold hover:bg-primary-700 transition-colors shrink-0 cursor-pointer select-none">
              Ҷустуҷӯ
            </button>
          </div>

          {/* Autocomplete suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-[105%] left-0 right-0 bg-white border border-slate-100 rounded-3xl shadow-xl z-50 p-2 flex flex-col gap-1">
              {suggestions.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectSuggestion(product)}
                  className="flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-2xl cursor-pointer transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 object-cover rounded-xl border border-slate-100"
                  />
                  <div className="flex flex-col flex-1">
                    <span className="text-sm font-semibold text-slate-800">{product.name}</span>
                    <span className="text-xs text-slate-400">{product.weight} {product.unit}</span>
                  </div>
                  <span className="text-sm font-bold text-primary">{formatPrice(product.price)}</span>
                </div>
              ))}
            </div>
          )}
        </form>

        {/* ICONS */}
        <div className="flex items-center gap-5 shrink-0">
          
          {/* Профил */}
          <Link href="/profile" className="flex items-center gap-2 text-gray-600 hover:text-primary group">
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
              {user && user.avatar ? (
                <img src={user.avatar} alt={user.firstName} className="w-full h-full rounded-full object-cover" />
              ) : (
                <User className="w-5 h-5" />
              )}
            </div>
            <div className="leading-tight">
              <div className="text-xs text-gray-400">Хуш омадед</div>
              <div className="text-sm font-semibold text-gray-800">{user ? user.firstName : 'Профил'}</div>
            </div>
          </Link>

          {/* Дӯстдошта */}
          <Link href="/favorites" className="relative flex items-center gap-2 text-gray-600 hover:text-primary group">
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
              <Heart className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="text-xs text-gray-400">Сохта шуд</div>
              <div className="text-sm font-semibold text-gray-800">Дӯстдошта</div>
            </div>
            {favoriteCount > 0 && (
              <span className="absolute -top-1 left-6 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                {favoriteCount}
              </span>
            )}
          </Link>

          {/* Сабад */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="relative flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-4 h-11 hover:border-primary hover:bg-primary-50 transition-all group cursor-pointer text-left"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </div>
            <div className="leading-tight">
              <div className="text-xs text-gray-400">Сабад</div>
              <div className="text-sm font-bold text-gray-900">{formatPrice(total)}</div>
            </div>
          </button>
        </div>

      </div>

      {/* Mobile search bar */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ҷустуҷӯи маҳсулот..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 text-slate-800 placeholder-slate-400 text-xs rounded-full focus:outline-none focus:bg-white focus:border-primary transition-all duration-200"
          />
          <Search className="absolute left-3.5 top-3 text-slate-400" size={14} />
        </form>
      </div>

    </header>
  );
};
export default Header;
