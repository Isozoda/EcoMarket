'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import useFavorites from '@/hooks/useFavorites';
import { MOCK_PRODUCTS } from '@/services/mockData';
import ProductCard from '@/components/product/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, isMounted } = useFavorites();

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center min-h-[400px] select-none text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          <span className="text-xs font-semibold text-slate-400 animate-pulse">
            Маҳсулотҳои дӯстдошта борборсозӣ мешаванд...
          </span>
        </div>
      </div>
    );
  }

  // Filter favorite products from mock lists
  const favoriteProducts = MOCK_PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Breadcrumbs & Title */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Дӯстдоштаҳо</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Маҳсулотҳои дӯстдошта
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase mt-0.5">
          Маҳсулотҳои писандидаи шумо дар як ҷо
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[350px] text-slate-400 gap-5 text-center bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm">
          <div className="w-20 h-20 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
            <Heart size={38} className="fill-current text-red-500" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-extrabold text-slate-700 text-base">Рӯйхати дӯстдоштаҳо холӣ аст</h2>
            <p className="text-xs text-slate-400 max-w-[260px] mx-auto">
              Шумо метавонед ба каталог гузашта, ба маҳсулотҳое, ки писанданд, аломати дил гузоред.
            </p>
          </div>
          <Link
            href="/catalog"
            className="px-8 py-3 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200"
          >
            Ба каталог гузаштан
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-2">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
