'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Sidebar from '../../components/layout/Sidebar';
import HeroBanner from '../../components/home/HeroBanner';
import CategoryIcons from '../../components/home/CategoryIcons';
import ProductsSection from '../../components/home/ProductsSection';
import FlashSaleCard from '../../components/home/FlashSaleCard';
import PromoBlocks from '../../components/home/PromoBlocks';
import { Star, ShieldCheck, Tag, Zap, CheckCircle2, Send, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function HomePage() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Шумо бо муваффақият обуна шудед!');
      setEmail('');
    }
  };

  const benefits = [
    { id: 1, title: 'Маҳсулоти 100% табиӣ', desc: 'Ҳама маҳсулот аз боғҳои экологӣ тоза ҷамъоварӣ мешаванд.' },
    { id: 2, title: 'Нархҳои дастрас', desc: 'Мо нархҳои оқилона ва бе миёнаравҳоро пешниҳод менамоем.' },
    { id: 3, title: 'Таҳвили зуд ва боэтимод', desc: 'Расонидани фармоишҳо дар давоми 60 дақиқа ба хонаи шумо.' },
    { id: 4, title: 'Кафолати сифат', desc: 'Агар сифат маъқул нашавад, мо маблағро бармегардонем.' }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Зебо Раҳмонова',
      rating: 5,
      role: 'Мизоҷи доимӣ',
      comment: 'Маҳсулот ҳамеша тару тоза ва босифат меояд. Хизматрасонии таҳвил хеле зуд аст. Ташаккур ба Эко Маркет!',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=80&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Фирдавс Мирзоев',
      rating: 5,
      role: 'Ошпаз',
      comment: 'Аз ин сайт ман барои тарабхонаи худ сабзавот мехарам. Ҳамеша помидору бодиринги тоза меоранд. Нархҳо хубанд.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=80&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Мадина Ҳакими',
      rating: 5,
      role: 'Модар',
      comment: 'Барои кӯдаконам аз ин ҷо себи сурх ва шири тоза фармоиш медиҳам. Хидмати дастгирӣ ва чати AI низ хеле фаҳмост.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=80&auto=format&fit=crop'
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      
      {/* Sidebar + Hero Slider area */}
      <div className="flex items-start gap-6">
        <Sidebar inline={true} />
        <div className="flex-1 w-full overflow-hidden">
          <HeroBanner />
        </div>
      </div>

      {/* Categories horizontal list */}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1">Категорияҳо</h3>
        <CategoryIcons />
      </div>

      {/* Popular products section + Flash Sale Card */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        
        {/* Popular products list - w-3/4 */}
        <div className="flex-1 w-full lg:w-3/4">
          <ProductsSection title="Маҳсулоти маъмулӣ" />
        </div>

        {/* Flash Sale - w-1/4 */}
        <div className="w-full lg:w-1/4 flex flex-col gap-6 select-none mt-6">
          <div className="flex items-center justify-between h-[36px]"> {/* matching height of ProductsSection title */}
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">
              Тахфифҳои рӯз
            </h2>
            <Link
              href="/catalog?category=discount"
              className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-primary hover:text-primary-700 transition-colors"
            >
              <span>Ҳамааш</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-1">
            <FlashSaleCard showHeader={false} />
          </div>
        </div>

      </div>

      {/* Promo banner blocks */}
      <PromoBlocks />

      {/* Fresh Vegetables Section */}
      <ProductsSection title="Сабзавоти тару тоза" categoryFilter="sabzavot" />

      {/* Fresh Fruits Section */}
      <ProductsSection title="Меваи тару тоза" categoryFilter="meva" />

      {/* Why Eco Market? Benefits */}
      <section className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm mt-4 select-none">
        <div className="text-center max-w-lg mx-auto mb-10 flex flex-col gap-2">
          <h2 className="text-2xl font-extrabold text-slate-800">Чаро Эко Маркет?</h2>
          <p className="text-sm text-slate-500 font-medium">Арзишҳое, ки мо барои мизоҷон муҳим мешуморем</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="flex flex-col items-center text-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:scale-102 transition-transform duration-200">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <CheckCircle2 size={24} className="stroke-[2.5]" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-800">{benefit.title}</h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer testimonials */}
      <section className="flex flex-col gap-6 select-none">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Шарҳҳои муштариён</h2>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-0.5">Мизоҷони мо дар бораи мо чӣ мегӯянд</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between gap-5">
              <p className="text-slate-600 text-sm italic leading-relaxed">
                "{t.comment}"
              </p>
              
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-100"
                />
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-sm text-slate-800">{t.name}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] text-slate-400 font-semibold">{t.role}</span>
                    <div className="flex items-center text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={10} className="fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter signup banner */}
      <section className="bg-primary rounded-[32px] p-8 md:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lg shadow-primary-100 mt-4 select-none relative overflow-hidden">
        {/* Background leaf graphic effects */}
        <div className="absolute right-0 top-0 w-48 h-48 bg-white/5 rounded-full -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 pointer-events-none" />

        <div className="flex flex-col gap-2 max-w-lg text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
            Дар бораи аксияҳо аввалин шуда бидонед!
          </h2>
          <p className="text-sm text-primary-100 font-medium">
            Ба хабарномаи мо обуна шавед ва аз тахфифҳо, дастурҳои нав ва пешниҳодҳои махсус бохабар бошед.
          </p>
        </div>

        <form onSubmit={handleSubscribe} className="w-full max-w-md flex items-center bg-white rounded-full p-1.5 shadow-md">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Почтаи электронии худро ворид кунед"
            required
            className="flex-1 pl-5 pr-3 py-2 bg-transparent text-slate-800 placeholder-slate-400 text-xs md:text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer select-none"
          >
            <span>Обуна шудан</span>
            <Send size={14} />
          </button>
        </form>
      </section>

    </div>
  );
}
