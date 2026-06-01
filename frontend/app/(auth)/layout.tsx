import React from 'react';
import Link from 'next/link';
import { Leaf } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6 relative overflow-hidden select-none">
      
      {/* Background visual organic elements */}
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      
      {/* Core card box */}
      <div className="w-full max-w-[420px] flex flex-col gap-6 relative z-10 animate-fade-in">
        
        {/* Header brand logo */}
        <Link href="/" className="flex items-center gap-2.5 justify-center self-center group">
          <div className="bg-primary text-white p-2.5 rounded-2xl group-hover:scale-105 transition-transform duration-200 shadow-sm shadow-primary-100">
            <Leaf size={22} className="fill-current" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-800 group-hover:text-primary transition-colors">
            ЭКО МАРКЕТ
          </span>
        </Link>

        {children}

      </div>
    </div>
  );
}
