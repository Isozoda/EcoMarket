'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { name: 'Сабзавот',                icon: '🥦', slug: 'sabzavot' },
  { name: 'Мева ва буттамева',       icon: '🍎', slug: 'meva' },
  { name: 'Гиёҳҳо ва кабудӣ',       icon: '🌿', slug: 'kabudi' },
  { name: 'Маҳсулоти ширӣ',         icon: '🥛', slug: 'shiri' },
  { name: 'Чакка ва панир',          icon: '🧀', slug: 'chakkayu-panir' },
  { name: 'Донагиҳо ва ғалладона',  icon: '🌾', slug: 'donagiho' },
  { name: 'Ширинӣ ва кондитерӣ',   icon: '🍬', slug: 'shiriniho' },
  { name: 'Нӯшокиҳо',              icon: '🧃', slug: 'nushokiho' },
  { name: 'Маҳсулоти рӯзгор',      icon: '🧴', slug: 'ruzgor' },
  { name: 'Маҳсулоти гӯштӣ',       icon: '🥩', slug: 'gushti-mock' },
  { name: 'Моҳӣ ва баҳрӣ',        icon: '🐟', slug: 'mohi-mock' },
  { name: 'Тахфифҳо ва аксияҳо',   icon: '🏷️', slug: 'discount' },
  { name: 'Ҳамаи категорияҳо',     icon: '▦',  slug: 'all' },
];

export const CategorySidebar: React.FC = () => {
  return (
    <aside className="w-[230px] shrink-0 self-start hidden lg:block select-none">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {CATEGORIES.map((cat, i) => (
          <Link
            key={cat.slug}
            href={cat.slug === 'all' ? '/catalog' : `/catalog?category=${cat.slug}`}
            className={`
              flex items-center justify-between px-4 py-[11px] text-sm
              text-gray-700 hover:bg-[#F0FDF4] hover:text-[#16A34A]
              transition-colors group cursor-pointer
              ${i < CATEGORIES.length - 1 ? 'border-b border-gray-50' : ''}
            `}
          >
            <div className="flex items-center gap-3">
              <span className="text-base w-5 text-center leading-none">{cat.icon}</span>
              <span className="font-medium">{cat.name}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#16A34A] transition-colors" />
          </Link>
        ))}
      </div>
    </aside>
  );
};
export default CategorySidebar;
