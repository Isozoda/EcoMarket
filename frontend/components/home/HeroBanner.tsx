'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export const HeroBanner: React.FC = () => {
  const router = useRouter();

  const slides = [
    {
      id: 1,
      title1: 'Маҳсулоти табиӣ',
      title2: 'барои ҳар як хона.',
      description: <>Сабзавот, мева, ширӣ, донагиҳо ва<br/>дигар маҳсулоти тару тоза.</>,
      buttonText: 'Харидан',
      image: '/images/veg_basket.png',
      bg: 'bg-[#F0FDF4]',
    },
    {
      id: 2,
      title1: 'Таҳвили зуд',
      title2: 'ва боэтимод!',
      description: <>Фармоиши худро дар давоми 60 дақиқа<br/>дар дохили шаҳри Душанбе қабул кунед.</>,
      buttonText: 'Ба каталог',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=500&auto=format&fit=crop',
      bg: 'bg-emerald-50',
    },
    {
      id: 3,
      title1: '100% Органикӣ',
      title2: 'ва тоза.',
      description: <>Парвариш ёфта бе ягон маводи кимиёвии<br/>зарарнок мустақим аз боғҳо.</>,
      buttonText: 'Харидан',
      image: 'https://images.unsplash.com/photo-1610348725531-843dff14f9da?q=80&w=500&auto=format&fit=crop',
      bg: 'bg-[#F0FDF4]',
    }
  ];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-gray-100 shadow-sm group select-none">
      
      {/* Стрелкаҳо */}
      <button className="swiper-button-prev absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full shadow flex items-center justify-center hover:bg-white z-20 transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer border-0">
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>
      <button className="swiper-button-next absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full shadow flex items-center justify-center hover:bg-white z-20 transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer border-0">
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </button>

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          el: '.custom-pagination',
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        loop={true}
        className="w-full h-[360px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`relative w-full h-full flex items-center ${slide.bg}`}>
              
              {/* Матн — чап */}
              <div className="flex-1 px-14 py-10 z-10">
                <h1 className="text-[42px] font-black text-[#16A34A] leading-[1.1] mb-1">
                  {slide.title1}
                </h1>
                <h2 className="text-[42px] font-black text-gray-800 leading-[1.1] mb-5">
                  {slide.title2}
                </h2>
                <p className="text-gray-500 text-[15px] leading-relaxed mb-8 max-w-[320px]">
                  {slide.description}
                </p>
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-base px-8 py-3.5 rounded-xl transition-colors shadow-sm shadow-green-200"
                >
                  {slide.buttonText} &rarr;
                </Link>
              </div>

              {/* Акс — рост, поёнаш ба поёни banner часпида */}
              <div className="absolute right-0 bottom-0 h-full w-[480px]">
                <img
                  src={slide.image}
                  alt={slide.title1}
                  className="w-full h-full object-contain object-right-bottom"
                />
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination bullets */}
      <div className="custom-pagination absolute bottom-6 left-14 z-10 flex gap-2" />

    </div>
  );
};
export default HeroBanner;
