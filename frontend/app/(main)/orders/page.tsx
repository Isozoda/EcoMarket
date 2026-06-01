'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { ordersService } from '@/services/orders.service';
import { formatPrice, formatDate } from '@/lib/utils';
import { ShoppingBag, ChevronRight, Calendar, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function OrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Redirect or guard if unauthenticated
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Load orders history
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const list = await ordersService.getAll();
        setOrders(list);
      } catch (err) {
        console.error(err);
        toast.error('Ҳангоми боркунии таърихи фармоишҳо хатогӣ рӯй дод.');
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Breadcrumbs & Title */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Фармоишҳои ман</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Таърихи фармоишҳо
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase mt-0.5">
          Ҳамаи фармоишҳои шумо ва ҳолати онҳо
        </p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm min-h-[350px]">
        {loading ? (
          <div className="flex items-center justify-center min-h-[250px]">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <span className="text-xs font-semibold text-slate-400 animate-pulse">
                Фармоишҳо борборсозӣ мешаванд...
              </span>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[250px] text-slate-400 gap-5 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-50 text-slate-350 flex items-center justify-center">
              <ShoppingBag size={38} />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-extrabold text-slate-700 text-base">Таърихи фармоишҳо холӣ аст</h2>
              <p className="text-xs text-slate-400 max-w-[260px] mx-auto">
                Шумо то ҳол фармоише нагузоштаед.
              </p>
            </div>
            <Link
              href="/catalog"
              className="px-8 py-3 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200"
            >
              Ба харид кардан
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((o) => (
              <div
                key={o.id}
                onClick={() => router.push(`/orders/${o.id}`)}
                className="flex flex-col sm:flex-row sm:items-center justify-between border border-slate-100 p-4 rounded-2xl hover:bg-slate-50/50 cursor-pointer transition-colors gap-3"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-bold text-xs">
                    #
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-extrabold text-slate-800">{o.orderNumber}</span>
                    <span className="text-[10px] text-slate-400 font-semibold mt-0.5 flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{formatDate(o.date)}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 justify-between sm:justify-end">
                  <div className="hidden md:flex items-center gap-1.5">
                    {o.items.slice(0, 3).map((item: any, i: number) => (
                      <img
                        key={i}
                        src={item.product.image}
                        alt="mini"
                        className="w-8 h-8 rounded-lg object-cover border border-slate-100"
                      />
                    ))}
                    {o.items.length > 3 && (
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] text-slate-500 font-bold border border-slate-100">
                        +{o.items.length - 3}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-extrabold text-slate-800">{formatPrice(o.totalAmount)}</span>
                    
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                      o.status === 'Дар роҳ'
                        ? 'bg-amber-100 text-amber-800'
                        : o.status === 'Расонида шуд'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {o.status}
                    </span>

                    <ChevronRight size={16} className="text-slate-400 hidden sm:inline" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
