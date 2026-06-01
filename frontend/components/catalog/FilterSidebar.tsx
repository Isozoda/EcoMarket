'use client';

import React from 'react';
import { MOCK_CATEGORIES } from '../../services/mockData';
import { CheckCircle2 } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  selectedRating: number | null;
  onSelectRating: (rating: number | null) => void;
  onClearFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceRangeChange,
  selectedBrands,
  onToggleBrand,
  selectedRating,
  onSelectRating,
  onClearFilters,
}) => {
  const categories = MOCK_CATEGORIES;
  
  const brands = [
    { name: 'Local', count: 365 },
    { name: 'Organic', count: 43 },
    { name: 'Bio', count: 38 },
    { name: 'Premium', count: 28 },
  ];

  const ratings = [5, 4, 3];

  return (
    <aside className="w-full md:w-[260px] flex flex-col gap-6 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm select-none">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-50 pb-3">
        <h3 className="font-extrabold text-slate-800 text-sm tracking-wider uppercase">Филтрҳо</h3>
        <button
          onClick={onClearFilters}
          className="text-xs text-primary hover:text-primary-700 font-bold transition-colors cursor-pointer"
        >
          Тоза кардан
        </button>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-col gap-2.5">
        <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Категорияҳо</h4>
        <div className="flex flex-col gap-1.5 max-h-[220px] overflow-y-auto pr-1">
          <button
            onClick={() => onSelectCategory('all')}
            className={`flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-primary-50 text-primary font-bold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Ҳамаи маҳсулот</span>
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              18,560
            </span>
          </button>
          
          {categories
            .filter((c) => c.slug !== 'new' && c.slug !== 'discount')
            .map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.slug)}
                className={`flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-primary-50 text-primary font-bold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </div>
                {cat.count && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedCategory === cat.slug ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                )}
              </button>
            ))}
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Price Filter */}
      <div className="flex flex-col gap-3">
        <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Нарх</h4>
        
        {/* Simple slider or input fields */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 font-semibold pl-1">Аз</span>
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => onPriceRangeChange([parseFloat(e.target.value) || 0, priceRange[1]])}
              className="w-full text-xs font-bold text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-xl focus:outline-none focus:bg-white focus:border-primary"
            />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 font-semibold pl-1">То</span>
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => onPriceRangeChange([priceRange[0], parseFloat(e.target.value) || 0])}
              className="w-full text-xs font-bold text-slate-700 bg-slate-50 border border-slate-100 px-3 py-2 rounded-xl focus:outline-none focus:bg-white focus:border-primary"
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Brand Filter */}
      <div className="flex flex-col gap-2.5">
        <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Бренд</h4>
        <div className="flex flex-col gap-2">
          {brands.map((b) => {
            const isChecked = selectedBrands.includes(b.name);
            return (
              <label
                key={b.name}
                className="flex items-center justify-between text-xs font-semibold text-slate-600 cursor-pointer hover:text-slate-800"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleBrand(b.name)}
                    className="w-4 h-4 text-primary bg-slate-50 border-slate-200 rounded-md focus:ring-primary focus:ring-offset-0 focus:ring-2 cursor-pointer"
                  />
                  <span>{b.name}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">({b.count})</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-slate-100" />

      {/* Rating Filter */}
      <div className="flex flex-col gap-2.5">
        <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Рейтинг</h4>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onSelectRating(null)}
            className={`flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              selectedRating === null ? 'bg-slate-50 text-slate-800' : 'text-slate-500 hover:bg-slate-50/50'
            }`}
          >
            <span>Ҳама</span>
          </button>
          
          {ratings.map((star) => (
            <button
              key={star}
              onClick={() => onSelectRating(star)}
              className={`flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                selectedRating === star ? 'bg-primary-50 text-primary font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < star ? 'text-amber-400' : 'text-slate-200'}>★</span>
                ))}
                <span className="text-slate-600 text-[10px] font-bold ml-1.5">ва зиёдтар</span>
              </div>
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
};
export default FilterSidebar;
