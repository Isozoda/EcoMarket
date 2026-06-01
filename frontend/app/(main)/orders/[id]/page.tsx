'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { ordersService } from '@/services/orders.service';
import { formatPrice, formatDate } from '@/lib/utils';
import { 
  ArrowLeft, 
  Calendar, 
  Truck, 
  Wallet, 
  CreditCard, 
  Landmark, 
  CheckCircle,
  MapPin,
  Clock,
  Phone,
  User as UserIcon
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { user, isAuthenticated } = useAuthStore();
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // Redirect if unauthenticated
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Load order details
  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await ordersService.getById(id);
        setOrder(data);
      } catch (err) {
        console.error(err);
        toast.error('Фармоиш ёфт нашуд ё хатогӣ рӯй дод.');
      } finally {
        setLoading(false);
      }
    };
    if (user && id) {
      fetchOrder();
    }
  }, [user, id]);

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Breadcrumbs & Title */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span onClick={() => router.push('/orders')} className="hover:text-primary cursor-pointer">Фармоишҳои ман</span>
          <span>/</span>
          <span className="text-primary font-bold">Тафсилоти фармоиш</span>
        </div>
        
        <div className="flex items-center gap-3 mt-1">
          <button
            onClick={() => router.push('/orders')}
            className="p-2 hover:bg-slate-100 rounded-full border border-slate-200 text-slate-500 hover:text-slate-800 transition-all cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
            Фармоиши {order ? order.orderNumber : ''}
          </h1>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm min-h-[350px]">
        {loading ? (
          <div className="flex items-center justify-center min-h-[250px]">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <span className="text-xs font-semibold text-slate-400 animate-pulse">
                Тафсилот борборсозӣ мешавад...
              </span>
            </div>
          </div>
        ) : !order ? (
          <div className="flex flex-col items-center justify-center min-h-[250px] text-slate-400 gap-5 text-center">
            <span className="text-4xl">⚠️</span>
            <h2 className="font-extrabold text-slate-700 text-base">Фармоиш ёфт нашуд</h2>
            <Link href="/orders" className="px-6 py-2.5 bg-primary text-white rounded-full text-xs font-bold shadow-md">
              Ба таърихи фармоишҳо баргардед
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            {/* Status & Date */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wide">Ҳолат:</span>
                <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                  order.status === 'Дар роҳ'
                    ? 'bg-amber-100 text-amber-800'
                    : order.status === 'Расонида шуд'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {order.status}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                <Calendar size={14} />
                Санаи фармоиш: {formatDate(order.date)}
              </span>
            </div>

            {/* Products List */}
            <div className="flex flex-col gap-4">
              <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2">Маҳсулотҳо</h3>
              <div className="flex flex-col gap-3">
                {order.items.map((item: any) => (
                  <div 
                    key={item.product.id} 
                    className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0 text-xs sm:text-sm font-semibold"
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-12 h-12 object-cover rounded-xl border border-slate-100" 
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-slate-800 hover:text-primary cursor-pointer transition-colors" onClick={() => router.push(`/product/${item.product.slug}`)}>
                          {item.product.name}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold uppercase">
                          {item.product.weight} {item.product.unit} × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-extrabold text-slate-850">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping & Payment Summary card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 border border-slate-100 p-5 rounded-2xl text-xs sm:text-sm text-slate-600 font-semibold mt-2">
              
              {/* Delivery Details */}
              <div className="flex flex-col gap-4 border-b md:border-b-0 md:border-r border-slate-200/60 pb-4 md:pb-0 md:pr-6">
                <h4 className="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
                  <Truck size={16} className="text-primary" />
                  <span>Маълумоти таҳвил</span>
                </h4>
                
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-start gap-2">
                    <UserIcon size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 font-bold">{order.name || user.firstName}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Phone size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{order.phone || user.phone}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{order.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{order.deliverySlot}</span>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="flex flex-col gap-4">
                <h4 className="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
                  {order.paymentMethod.includes('корт') ? (
                    <CreditCard size={16} className="text-primary" />
                  ) : order.paymentMethod.includes('банк') ? (
                    <Landmark size={16} className="text-primary" />
                  ) : (
                    <Wallet size={16} className="text-primary" />
                  )}
                  <span>Усули пардохт</span>
                </h4>

                <div className="flex flex-col gap-2.5">
                  <span className="text-slate-700 font-bold">{order.paymentMethod}</span>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider leading-relaxed bg-white border border-slate-100 p-2.5 rounded-xl w-fit mt-1">
                    Агар усули пардохт нақдӣ бошад, лутфан маблағро ба хаткашон ҳангоми гирифтани заказ супоред.
                  </p>
                </div>
              </div>

            </div>

            {/* Total Pricing Invoice breakdowns */}
            <div className="flex flex-col gap-2.5 items-end justify-end mt-4 text-xs sm:text-sm font-semibold text-slate-500 pr-2">
              <div className="flex gap-8 justify-between w-56">
                <span>Маҳсулотҳо:</span>
                <span className="text-slate-800 font-bold">
                  {formatPrice(order.totalAmount + order.discountAmount - order.deliveryFee)}
                </span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex gap-8 justify-between text-red-500 w-56">
                  <span>Тахфиф:</span>
                  <span className="font-bold">- {formatPrice(order.discountAmount)}</span>
                </div>
              )}
              <div className="flex gap-8 justify-between w-56">
                <span>Таҳвил:</span>
                <span className="text-slate-800 font-bold">
                  {order.deliveryFee === 0 ? 'Ройгон' : formatPrice(order.deliveryFee)}
                </span>
              </div>
              <div className="h-px bg-slate-200 w-56 my-1.5" />
              <div className="flex gap-8 justify-between text-base font-extrabold text-slate-800 w-56">
                <span>Ҷамъ:</span>
                <span className="text-primary text-lg">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
