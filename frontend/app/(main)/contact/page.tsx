'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Send, Mail, MapPin, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function ContactPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.error('Лутфан тамоми майдонҳоро пур кунед.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Паёми шумо бо муваффақият фиристода шуд!');
      setName('');
      setPhone('');
      setMessage('');
    }, 1500);
  };

  const contactCards = [
    { title: 'Телефон', desc: '+992 20 568 68 84', note: 'Ҳар рӯз 08:00 - 22:00', icon: <Phone className="w-6 h-6 text-primary" /> },
    { title: 'Telegram', desc: '@iso_dev_09', note: 'Ҳама вақт онлайн', icon: <Send className="w-6 h-6 text-primary" /> },
    { title: 'Почтаи электронӣ', desc: 'info@ecomarket.tj', note: 'Ҷавоби зуд дар 2 соат', icon: <Mail className="w-6 h-6 text-primary" /> },
    { title: 'Суроға', desc: 'ш. Душанбе, кӯчаи Бухоро 22', note: 'Ҷумҳурии Тоҷикистон', icon: <MapPin className="w-6 h-6 text-primary" /> },
  ];

  return (
    <div className="flex flex-col gap-10 select-none">
      
      {/* Breadcrumbs & Header */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Тамос</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Тамос бо мо
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase mt-0.5">Мо ҳамеша омодаем ба саволҳои шумо ҷавоб диҳем</p>
      </div>

      {/* Grid of contact details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactCards.map((c, i) => (
          <div key={i} className="bg-white border border-slate-105 p-6 rounded-3xl shadow-sm hover:scale-102 transition-transform duration-200 flex flex-col gap-4">
            <div className="p-3 bg-primary-50 rounded-2xl w-fit">{c.icon}</div>
            <div className="flex flex-col gap-1">
              <h3 className="font-extrabold text-slate-800 text-sm">{c.title}</h3>
              <span className="text-xs font-bold text-slate-700 leading-snug mt-1">{c.desc}</span>
              <span className="text-[10px] text-slate-400 font-semibold mt-0.5 uppercase tracking-wide">{c.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded Map + Feedback Form splits */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        
        {/* Map - w-1/2 */}
        <div className="flex-1 w-full lg:w-1/2 bg-white border border-slate-100 rounded-3xl overflow-hidden min-h-[360px] shadow-sm select-none">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3119.531201509653!2d68.7842603!3d38.5686884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5d1e2a09a32c3%3A0x67393c282d68884!2z0YPQuy4g0JHRg9GF0LDRgNCwIDIyLCDQlNGD0YjQsNC90LHQtSwg0KLQsNC00LbQuNC60LjRgdGC0LDQvQ!5e0!3m2!1sru!2stj!4v1780223684000!5m2!1sru!2stj"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[360px]"
          />
        </div>

        {/* Feedback form - w-1/2 */}
        <div className="w-full lg:w-1/2 bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="flex flex-col gap-1 mb-4">
            <h3 className="font-extrabold text-slate-850 text-base">Саволе доред? Паём нависед</h3>
            <p className="text-xs text-slate-400">Шакли зерро пур кунед, мо ба зудӣ ҷавоб медиҳем.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Ном"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Номи худро нависед"
              required
            />
            <Input
              label="Рақами телефон"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+992 XX XXX XX XX"
              required
            />
            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600 pl-1 select-none">Паём</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Саволи худро дар ин ҷо нависед..."
                required
                className="w-full px-4 py-2.5 rounded-2xl border bg-white border-slate-200 text-slate-800 text-sm placeholder-slate-400 transition-all duration-205 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary-50 resize-none font-semibold"
              />
            </div>

            <Button
              type="submit"
              loading={loading}
              className="w-full mt-2"
              icon={<MessageSquare size={16} />}
            >
              Фиристодани паём
            </Button>
          </form>
        </div>

      </div>

    </div>
  );
}
