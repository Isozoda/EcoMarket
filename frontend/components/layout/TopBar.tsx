import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, ChevronDown, Truck } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="h-10 bg-white border-b border-gray-100 text-sm text-gray-600 select-none">
      <div className="max-w-[96%] mx-auto px-6 h-full flex items-center justify-between">
        
        {/* Чап */}
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-1.5 hover:text-primary cursor-pointer">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Душанбе</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>
          <span className="flex items-center gap-1.5 text-primary font-medium">
            <Truck className="w-4 h-4" />
            Таҳвили ройгон аз 300 сомонӣ
          </span>
        </div>

        {/* Рост */}
        <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-primary transition-colors">Дар бораи мо</Link>
          <Link href="/delivery" className="hover:text-primary transition-colors">Таҳвил ва пардохт</Link>
          <Link href="/faq" className="hover:text-primary transition-colors">Саволҳо</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Тамос</Link>
          <a href="tel:+992881234567" className="flex items-center gap-1.5 font-medium text-gray-800 hover:text-primary transition-colors">
            <Phone className="w-4 h-4 text-primary" />
            +992 88 123 45 67
          </a>
          <button className="flex items-center gap-1 hover:text-primary cursor-pointer">
            Тоҷикӣ <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default TopBar;
