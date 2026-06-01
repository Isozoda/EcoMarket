'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const PromoBlocks: React.FC = () => {
  const router = useRouter();

  const blocks = [
    {
      id: 1,
      title: 'Тахфифи калон барои сабзавотҳо',
      highlight: 'То -30%',
      description: 'Сабзавотҳои тару тоза барои оилаи шумо',
      bg: 'bg-linear-to-br from-emerald-500 to-green-600',
      text: 'text-white',
      buttonBg: 'bg-white text-emerald-800 hover:bg-emerald-50',
      category: 'sabzavot',
    },
    {
      id: 2,
      title: 'Меваҳои тару тоза',
      highlight: 'Нархи беҳтарин',
      description: 'Себи кӯҳӣ, афлесун, банан ва дигар меваҳо',
      bg: 'bg-linear-to-br from-amber-400 to-orange-500',
      text: 'text-white',
      buttonBg: 'bg-white text-orange-800 hover:bg-orange-50',
      category: 'meva',
    },
    {
      id: 3,
      title: 'Ширӣ ва маҳсулоти ширӣ',
      highlight: 'Сифати кафолатдор',
      description: 'Шир, чакка, қаймоқ ва панири тоза',
      bg: 'bg-linear-to-br from-blue-500 to-indigo-600',
      text: 'text-white',
      buttonBg: 'bg-white text-indigo-800 hover:bg-indigo-50',
      category: 'shiri',
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 select-none">
      {blocks.map((block) => (
        <motion.div
          key={block.id}
          whileHover={{ scale: 1.02 }}
          className={`rounded-[32px] p-6 flex flex-col justify-between h-[200px] ${block.bg} ${block.text} shadow-md`}
        >
          <div className="flex flex-col gap-1.5">
            <span className="bg-white/20 text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded-full w-fit backdrop-blur-xs">
              {block.highlight}
            </span>
            <h3 className="font-extrabold text-lg leading-tight mt-1">
              {block.title}
            </h3>
            <p className="text-xs opacity-90 font-medium">{block.description}</p>
          </div>

          <button
            onClick={() => router.push(`/catalog?category=${block.category}`)}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold w-fit transition-all duration-200 cursor-pointer shadow-sm ${block.buttonBg}`}
          >
            <span>Харидан</span>
            <ArrowRight size={14} />
          </button>
        </motion.div>
      ))}
    </div>
  );
};
export default PromoBlocks;
