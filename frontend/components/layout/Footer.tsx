import React from 'react';
import Link from 'next/link';
import { Leaf, Send, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 mt-20 border-t border-slate-800 select-none">
      <div className="max-w-[96%] mx-auto px-4">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Logo & Description */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-white p-2 rounded-2xl">
                <Leaf size={24} className="fill-current" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                ЭКО МАРКЕТ
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Маҳсулоти табиӣ ва аз ҷиҳати экологӣ тоза барои ҳар як хонавода. Сабзавот, меваҳо, маҳсулоти ширӣ ва дигар анвои тару тозаро мустақим аз боғҳо ба хонаи шумо мерасонем.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a href="https://t.me/iso_dev_09" target="_blank" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors">
                <Send size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163c-.272-1.016-1.071-1.815-2.087-2.087C19.565 3.53 12 3.53 12 3.53s-7.565 0-9.411.546c-1.016.272-1.815 1.071-2.087 2.087C0 8.01 0 12 0 12s0 3.99.546 5.837c.272 1.016 1.071 1.815 2.087 2.087C4.435 20.47 12 20.47 12 20.47s7.565 0 9.411-.546c1.016-.272 1.815-1.071 2.087-2.087C24 15.99 24 12 24 12s0-3.99-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Маълумот</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">Дар бораи мо</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Блог</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Карера</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Шартҳои истифода</Link></li>
            </ul>
          </div>

          {/* Column 2: Service */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Хидматрасонӣ</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Таҳвил</Link></li>
              <li><Link href="/support" className="hover:text-primary transition-colors">Саволҳо</Link></li>
              <li><Link href="/support" className="hover:text-primary transition-colors">Бозгашт</Link></li>
              <li><Link href="/support" className="hover:text-primary transition-colors">Сиёсат</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Тамос</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="text-primary mt-0.5" />
                <a href="tel:+992881234567" className="text-slate-300 hover:text-white font-semibold transition-colors">
                  +992 88 123 45 67
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="text-primary mt-0.5" />
                <a href="mailto:info@ecomarket.tj" className="text-slate-300 hover:text-white transition-colors">
                  info@ecomarket.tj
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary mt-0.5" />
                <span>ш. Душанбе, кӯчаи Бухоро 22, Тоҷикистон</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="w-full h-px bg-slate-800 my-10" />

        {/* Bottom Panel */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <span>© 2026 Эко Маркет. Ҳама ҳуқуқҳо ҳифз шудаанд.</span>
          
          {/* Payment Badges */}
          <div className="flex items-center gap-3 text-slate-500 font-bold tracking-widest bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <span className="text-emerald-500">VISA</span>
            <span className="text-amber-500">MC</span>
            <span className="text-blue-500">МИР</span>
            <span className="text-red-500">UnionPay</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
