'use client';

import React from 'react';
import Link from 'next/link';
import { Zap, Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-100 select-none hidden md:block">
      <div className="max-w-[96%] mx-auto px-6">
        <div className="flex items-center h-12">

          {/* Категорияҳо тугма — точно 230px = logo width */}
          <button className="w-[230px] shrink-0 flex items-center gap-2.5 h-full bg-[#16A34A] text-white font-semibold text-sm px-4 hover:bg-[#15803D] transition-colors cursor-pointer">
            <Menu className="w-5 h-5" />
            Категорияҳо
          </button>

          {/* Links */}
          <div className="flex items-center flex-1 px-2 h-full">
            {[
              { label: 'Аксияҳо', href: '/catalog?category=discount' },
              { label: 'Тахфифҳо', href: '/catalog?category=discount' },
              { label: 'Маҳсулоти нав', href: '/catalog?category=new', isNew: true },
              { label: 'Беҳтарин фурӯшҳо', href: '/catalog?popular=true' },
              { label: 'Тамғаҳои мо', href: '/about' },
            ].map(item => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-1.5 px-4 h-full text-sm text-gray-700 hover:text-[#16A34A] font-medium transition-colors whitespace-nowrap"
              >
                {item.label}
                {item.isNew && (
                  <span className="text-[10px] bg-[#16A34A] text-white px-1.5 py-0.5 rounded font-bold">NEW</span>
                )}
              </Link>
            ))}
          </div>

          {/* Таҳвили зуд — рост */}
          <Link href="/catalog?express=true" className="flex items-center gap-1.5 text-[#16A34A] font-semibold text-sm hover:opacity-80 ml-auto">
            <Zap className="w-4 h-4 fill-[#16A34A]" />
            Таҳвили зуд
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
