'use client';

import React from 'react';
import { Shield, Users, HelpCircle, Heart, Zap, Award, Target, Eye, BadgeCheck, Smile } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { name: 'Сифат', desc: 'Маҳсулоти босифат ва сертификатнок.', icon: <Shield className="w-8 h-8 text-primary" /> },
    { name: 'Боварӣ', desc: 'Бозори муштарии боварии мо муҳим аст.', icon: <Smile className="w-8 h-8 text-primary" /> },
    { name: 'Тозагӣ', desc: 'Маҳсулоти тоза ва табиӣ бе кимиёвиҳо.', icon: <Award className="w-8 h-8 text-primary" /> },
    { name: 'Хизматрасонии олӣ', desc: 'Дастгирии 24/7 ва муносибати хуш.', icon: <Users className="w-8 h-8 text-primary" /> },
    { name: 'Нархи дастрас', desc: 'Нархҳои оқилона барои ҳама мизоҷон.', icon: <TagIcon className="w-8 h-8 text-primary" /> },
    { name: 'Расонидани зуд', desc: 'Таҳвили зуд ба суроғаи муайян.', icon: <Zap className="w-8 h-8 text-primary" /> },
  ];

  const stats = [
    { num: '10,000+', text: 'Мизоҷони қаноатманд' },
    { num: '5,000+', text: 'Маҳсулот' },
    { num: '24/7', text: 'Дастгирии мизоҷон' },
    { num: '18', text: 'Минтақаҳои хизматрасонӣ' },
  ];

  const team = [
    { name: 'Саидмурод Саидов', role: 'Сармуассис', desc: 'Бо таҷрибаи 10+ сола дар соҳаи савдо.', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop' },
    { name: 'Фотима Қодирова', role: 'Менеҷери амалиёт', desc: 'Масъул барои таҳлил ва идоракунии маҳсулот.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop' },
    { name: 'Иқбол Мирзоев', role: 'Менеҷери доставки', desc: 'Таъмини таҳвили зуд ва бехатар ба мизоҷон.', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop' },
    { name: 'Малика Юсупова', role: 'Мушовири муштариён', desc: 'Дастгирии муштариён 24/7 онлайн.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop' }
  ];

  return (
    <div className="flex flex-col gap-12 select-none">
      
      {/* Hero Banner */}
      <section className="relative w-full h-[240px] md:h-[320px] rounded-[32px] overflow-hidden shadow-md">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop"
          alt="about hero"
          className="w-full h-full object-cover brightness-40"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-2.5 p-4 text-center">
          <span className="text-[10px] bg-primary text-white font-extrabold uppercase px-3.5 py-1 rounded-full tracking-wider shadow-sm">
            Дар бораи мо
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">ЭКО МАРКЕТ</h1>
          <p className="text-sm md:text-base text-primary-100 font-semibold max-w-lg">
            Маҳсулоти табиӣ ва босифат барои ҳар як оила
          </p>
        </div>
      </section>

      {/* Intro info box */}
      <section className="flex flex-col lg:flex-row items-center gap-10 bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm">
        <div className="flex-1 flex flex-col gap-4 text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight">
            Эко Маркет — супермаркети онлайнӣ дар хизмати ҳар як оила!
          </h2>
          <p>
            Эко Маркет соли 2018 дар шаҳри Душанбе таъсис ёфтааст ва ҳадафи мо пешниҳоди маҳсулоти табиӣ, тоза ва босифат бо нархҳои дастрас мебошад.
          </p>
          <p>
            Мо кӯшиш мекунем, ки хариди шумо осон, қулай ва боэътимод бошад. Маҳсулоти мо аз беҳтарин хоҷагиҳо ва истеҳсолкунандагони ватанӣ дастрас карда мешаванд.
          </p>
          <div className="font-bold text-slate-850 mt-2">Боварии шумо — сарвати асосии мост!</div>
        </div>

        <div className="w-full lg:w-1/2 aspect-video relative rounded-2xl overflow-hidden border border-slate-100 select-none">
          <img
            src="https://images.unsplash.com/photo-1543083503-0c40dac3e3c8?q=80&w=600&auto=format&fit=crop"
            alt="company building"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission Objectives cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 border border-slate-100 p-8 rounded-[28px] flex gap-5 items-start">
          <div className="p-3.5 bg-primary/10 text-primary rounded-2xl">
            <Target size={28} className="stroke-[2.5]" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-extrabold text-slate-800 text-base">Ҳадафи мо</h3>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              Пешниҳоди маҳсулоти босифати табиӣ ба ҳар як оила дар саросари Тоҷикистон ва осон намудани раванди харид.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 p-8 rounded-[28px] flex gap-5 items-start">
          <div className="p-3.5 bg-primary/10 text-primary rounded-2xl">
            <Eye size={28} className="stroke-[2.5]" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-extrabold text-slate-800 text-base">Ҳадафи ояндаи мо</h3>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              Табдил ёфтан ба беҳтарин ва калонтарин супермаркети онлайнии маҳсулоти экологӣ дар Тоҷикистон.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="flex flex-col gap-6 select-none">
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight text-center">
          Арзишҳои мо
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mt-2">
          {values.map((v, i) => (
            <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center flex flex-col items-center gap-3">
              <div className="p-3 bg-primary-50 rounded-xl">{v.icon}</div>
              <h4 className="font-bold text-xs text-slate-850">{v.name}</h4>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats counter */}
      <section className="bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-6 select-none text-center">
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col gap-1 items-center justify-center">
            <span className="text-3xl md:text-4xl font-black text-primary tracking-tight">{s.num}</span>
            <span className="text-xs text-slate-500 font-bold mt-1">{s.text}</span>
          </div>
        ))}
      </section>

      {/* Service regions */}
      <section className="flex flex-col lg:flex-row items-center gap-10 bg-slate-50 border border-slate-100 p-8 rounded-[32px]">
        <div className="w-full lg:w-1/2 relative rounded-2xl overflow-hidden shadow-xs select-none">
          {/* Mock Map Image */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop"
            alt="delivery map"
            className="w-full h-full object-cover aspect-video"
          />
        </div>
        
        <div className="flex-1 flex flex-col gap-4 text-xs font-semibold text-slate-600 pl-1 leading-relaxed">
          <h2 className="text-xl font-extrabold text-slate-805 tracking-tight mb-2">
            Мо дар саросари Тоҷикистон ба шумо хизмат мерасонем!
          </h2>
          <p className="text-sm">Айни замон мо дар шаҳрҳои калони фаъолият мекунем ва ҳар рӯз минтақаҳои навро фаро мегирем:</p>
          <div className="grid grid-cols-2 gap-3 mt-1 text-xs">
            {['Душанбе', 'Кӯлоб', 'Ваҳдат', 'Хуҷанд', 'Турсунзода', 'Ҳисор', 'Бохтар', 'Ёвон'].map((reg) => (
              <div key={reg} className="flex items-center gap-2 text-slate-700">
                <span className="text-primary text-base font-extrabold">✓</span>
                <span>{reg}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team catalog */}
      <section className="flex flex-col gap-6 select-none">
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight text-center">
          Дастаи мо
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
          {team.map((member, i) => (
            <div key={i} className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm text-center flex flex-col items-center gap-3 hover:scale-102 transition-transform duration-200">
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover border-2 border-primary-50 shadow-sm"
              />
              <div className="flex flex-col">
                <h4 className="font-extrabold text-sm text-slate-800">{member.name}</h4>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider mt-0.5">{member.role}</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold leading-relaxed px-2">
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

// Inline fallback TagIcon representation
const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
