'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ChevronRight, LayoutGrid, Menu } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import { MOCK_CATEGORIES } from '../../services/mockData';

interface SidebarProps {
  inline?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ inline = false }) => {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useUiStore();

  // Close sidebar drawer on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname, setSidebarOpen]);

  const categoriesList = [
    { id: 'cat-1', name: 'Сабзавот', slug: 'sabzavot', icon: '🥦' },
    { id: 'cat-2', name: 'Мева ва буттамева', slug: 'meva', icon: '🍎' },
    { id: 'cat-3', name: 'Гиёҳҳо ва кабудӣ', slug: 'kabudi', icon: '🌿' },
    { id: 'cat-4', name: 'Маҳсулоти ширӣ', slug: 'shiri', icon: '🥛' },
    { id: 'cat-5', name: 'Чакка ва панир', slug: 'chakkayu-panir', icon: '🧀' },
    { id: 'cat-6', name: 'Донагиҳо ва ғалладона', slug: 'donagiho', icon: '🌾' },
    { id: 'cat-7', name: 'Ширинӣ ва кондитерӣ', slug: 'shiriniho', icon: '🍬' },
    { id: 'cat-8', name: 'Нӯшокиҳо', slug: 'nushokiho', icon: '🧃' },
    { id: 'cat-9', name: 'Маҳсулоти рӯзгор', slug: 'ruzgor', icon: '🧴' },
    { id: 'cat-10', name: 'Маҳсулоти гӯштӣ', slug: 'gushti-mock', icon: '🥩' },
    { id: 'cat-11', name: 'Моҳӣ ва баҳрӣ', slug: 'mohi-mock', icon: '🐟' },
    { id: 'cat-12', name: 'Тахфифҳо ва аксияҳо', slug: 'discount', icon: '🔴 %' },
  ];

  const renderContent = (isInline: boolean) => (
    <div className={`flex flex-col h-full select-none ${isInline ? 'bg-white text-slate-700' : 'bg-white text-slate-700'}`}>
      
      {/* Header */}
      {isInline ? (
        <div className="bg-primary text-white px-5 py-4 font-bold text-sm tracking-wide flex items-center gap-2.5 rounded-t-3xl border-b border-primary-600">
          <Menu size={18} className="stroke-[2.5]" />
          <span>Категорияҳо</span>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50 text-slate-800">
          <div className="flex items-center gap-2 font-bold text-base text-primary">
            <LayoutGrid size={18} />
            <span>Категорияҳо</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer text-slate-500"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Categories List */}
      <nav className={`flex-1 overflow-y-auto ${isInline ? 'py-1.5 px-1 border-x border-b border-slate-100 rounded-b-3xl' : 'py-3'}`}>
        <ul className="flex flex-col gap-0.5 px-2">
          {categoriesList.map((category) => (
            <li key={category.id}>
              <Link
                href={`/catalog?category=${category.slug}`}
                className="flex items-center justify-between px-3.5 py-2 rounded-xl hover:bg-slate-50 active:scale-99 transition-all duration-150 group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg group-hover:scale-110 transition-transform">{category.icon}</span>
                  <span className="text-[13px] font-semibold text-slate-700 group-hover:text-primary group-hover:font-bold transition-colors">{category.name}</span>
                </div>
                <ChevronRight size={14} className="text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </Link>
            </li>
          ))}
          
          <li className="mt-1 border-t border-slate-100 pt-1.5">
            <Link
              href="/catalog"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors font-bold text-[13px] text-primary"
            >
              <LayoutGrid size={16} />
              <span>Ҳамаи категорияҳо</span>
            </Link>
          </li>
        </ul>
      </nav>

    </div>
  );

  // Render as inline sidebar for desktop home page layout
  if (inline) {
    return (
      <aside className="hidden lg:block w-[260px] h-[520px] rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-white">
        {renderContent(true)}
      </aside>
    );
  }

  // Render as overlay drawer for mobile and global toggle
  return (
    <>
      {/* Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 transition-opacity"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 bottom-0 left-0 w-[280px] bg-white z-50 shadow-2xl transition-transform duration-300 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {renderContent(false)}
      </div>
    </>
  );
};
export default Sidebar;
