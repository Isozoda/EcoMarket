'use client';

import React from 'react';
import Link from 'next/link';

const CAT_ICONS = [
  { name: 'Сабзавот',       emoji: '🥦', slug: 'sabzavot' },
  { name: 'Мева',           emoji: '🍎', slug: 'meva' },
  { name: 'Ширӣ',          emoji: '🥛', slug: 'shiri' },
  { name: 'Донагиҳо',      emoji: '🌾', slug: 'donagiho' },
  { name: 'Ширинӣ',       emoji: '🍬', slug: 'shiriniho' },
  { name: 'Нӯшокиҳо',     emoji: '🧃', slug: 'nushokiho' },
  { name: 'Маҳс. рӯзгор', emoji: '🧴', slug: 'ruzgor' },
  { name: 'Тахфифҳо',     emoji: '%',  slug: 'discount', isDiscount: true },
];

export const CategoryIconsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-4 md:grid-cols-8 gap-3 select-none">
      {CAT_ICONS.map(cat => (
        <Link
          key={cat.slug}
          href={`/catalog?category=${cat.slug}`}
          className="flex flex-col items-center gap-2.5 p-3 bg-white rounded-2xl border border-gray-100 hover:border-[#16A34A] hover:shadow-md transition-all group cursor-pointer"
        >
          <div className="w-[72px] h-[72px] rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden group-hover:bg-[#F0FDF4] transition-colors">
            {cat.isDiscount ? (
              <div className="w-full h-full bg-[#16A34A] rounded-xl flex items-center justify-center">
                <span className="text-white text-2xl font-black">%</span>
              </div>
            ) : (
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center text-3xl">
                {cat.emoji}
              </div>
            )}
          </div>
          <span className="text-xs text-gray-600 text-center font-medium leading-tight group-hover:text-[#16A34A] transition-colors">
            {cat.name}
          </span>
        </Link>
      ))}
    </div>
  );
};
export default CategoryIconsRow;
