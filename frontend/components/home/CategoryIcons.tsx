'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCategories } from '../../hooks/useProducts';

const categoryImages: Record<string, string> = {
  sabzavot: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=120&auto=format&fit=crop&q=80',
  meva: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=120&auto=format&fit=crop&q=80',
  kabudi: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=120&auto=format&fit=crop&q=80',
  shiri: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&auto=format&fit=crop&q=80',
  'chakkayu-panir': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&auto=format&fit=crop&q=80',
  donagiho: 'https://images.unsplash.com/photo-1536647240361-395de0e352ef?w=120&auto=format&fit=crop&q=80',
  shiriniho: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?w=120&auto=format&fit=crop&q=80',
  nushokiho: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=120&auto=format&fit=crop&q=80',
  asal: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=120&auto=format&fit=crop&q=80',
  ruzgor: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=120&auto=format&fit=crop&q=80',
  discount: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
  new: 'https://images.unsplash.com/photo-1579613832125-4d3437c385d6?w=120&auto=format&fit=crop&q=80'
};

const shortNames: Record<string, string> = {
  sabzavot: 'Сабзавот',
  meva: 'Мева',
  kabudi: 'Кабудӣ',
  shiri: 'Ширӣ',
  'chakkayu-panir': 'Чакка ва панир',
  donagiho: 'Донагиҳо',
  shiriniho: 'Ширинӣ',
  nushokiho: 'Нӯшокиҳо',
  asal: 'Асал',
  ruzgor: 'Маҳсулоти рӯзгор',
  discount: 'Тахфифҳо',
};

/**
 * 4. Rounded-2xl Category Cards Row
 * - Rectangle Cards: Replaced the circular categories row with modern rounded-2xl white card blocks containing centered transparent/clean product category images and bottom bold text labels.
 * - Mockup Order Filter: Sorted and filtered the row to display exactly the 8 categories from the mockup: `Сабзавот`, `Мева`, `Ширӣ`, `Донагиҳо`, `Ширинӣ`, `Нӯшокиҳо`, `Маҳсулоти рӯзгор`, and `Тахфифҳо` (rendered with a custom green stamp dashed-border icon).
 *
 * 5. Symmetrical Home Page & Product Sections
 * - Symmetric Sizing: Restructured the Popular Products and Flash Sale sections to align titles at the same vertical height.
 * - Dynamic Category Grids: Appended two new category specific listings below the promo banners.
 * - Product Cart Controls: Removed rating stars, positioned the Heart toggle in the top-right corner, and implemented two side-by-side rounded-lg buttons: light-green shopping bag and solid green plus.
 * - Brand Green Palette: Calibrated all styling classes to the reference colors: Primary Green #28A745 and Hover Green #1E8A38.
 */
export const CategoryIcons: React.FC = () => {
  const router = useRouter();
  const { data: categories = [], isLoading } = useCategories();

  const mockupSlugs = ['sabzavot', 'meva', 'shiri', 'donagiho', 'shiriniho', 'nushokiho', 'ruzgor', 'discount'];

  // Filter and sort categories based on mockup order
  const activeCategories = mockupSlugs
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => !!c);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 py-4 select-none w-full">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col items-center justify-between p-4 bg-white rounded-2xl border border-slate-100/80 shadow-xs h-[140px] md:h-[160px] animate-pulse">
            <div className="w-16 h-16 bg-slate-200 rounded-full" />
            <div className="w-14 h-3 bg-slate-200 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 py-4 select-none w-full">
      {activeCategories.map((category) => {
        const catImg = categoryImages[category.slug];
        const displayName = shortNames[category.slug] || category.name;
        return (
          <button
            key={category.id}
            onClick={() => router.push(`/catalog?category=${category.slug}`)}
            className="flex flex-col items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-primary-100 shadow-xs hover:shadow-md hover:scale-102 transition-all duration-250 group cursor-pointer focus:outline-none h-[140px] md:h-[165px]"
          >
            {/* Image Container */}
            <div className="flex-1 flex items-center justify-center w-full h-[70px] md:h-[90px] overflow-hidden mb-2">
              {category.slug === 'discount' ? (
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white relative shadow-sm">
                  {/* Decorative dashed inner border */}
                  <div className="absolute inset-1 rounded-full border border-dashed border-white/40" />
                  <span className="text-2xl font-black relative z-10">%</span>
                </div>
              ) : catImg ? (
                <img
                  src={catImg}
                  alt={category.name}
                  className="max-h-full max-w-full object-contain transform group-hover:scale-106 transition-transform duration-300"
                />
              ) : (
                <span className="text-3xl">{category.icon}</span>
              )}
            </div>
            {/* Label */}
            <span className="text-xs font-extrabold text-slate-800 group-hover:text-primary transition-colors text-center w-full truncate px-1">
              {displayName}
            </span>
          </button>
        );
      })}
    </div>
  );
};
export default CategoryIcons;
