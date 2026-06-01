'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import useCart from '@/hooks/useCart';
import { ordersService } from '@/services/orders.service';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Check, CreditCard, Landmark, Truck, Wallet, CheckCircle, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';
import { toast } from 'react-hot-toast';

// Zod Validation Schema for Step 2
const deliverySchema = z.object({
  name: z.string().min(2, { message: 'Лутфан номи худро ворид кунед (камтар аз 2 ҳарф)' }),
  phone: z.string().min(9, { message: 'Рақами телефон бояд на камтар аз 9 рақам бошад' }),
  address: z.string().min(5, { message: 'Лутфан суроғаи пурраро ворид кунед' }),
});

type DeliveryFormValues = z.infer<typeof deliverySchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear, getTotals } = useCart();
  const { subtotal, discount, delivery: deliveryFee, total } = getTotals();

  // Wizard Steps: 1 = Review, 2 = Info, 3 = Payment, 4 = Success
  const [step, setStep] = useState(1);
  const [placedOrder, setPlacedOrder] = useState<any>(null);
  
  // Custom billing slots & payments states
  const [deliverySlot, setDeliverySlot] = useState('Иҷро(2-3 соат) 10:00-14:00');
  const [paymentMethod, setPaymentMethod] = useState('Пардохт ҳангоми гирифтани заказ (Нақдӣ)');

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<DeliveryFormValues>({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      name: 'Исо Деваев',
      phone: '+992 20 568 68 84',
      address: 'кӯчаи Бухоро 22, ноҳияи Сино',
    },
  });

  const handleNextStep = () => {
    setStep((s) => s + 1);
  };

  const handlePrevStep = () => {
    setStep((s) => s - 1);
  };

  // Final form placement
  const onPlaceOrderSubmit = async (data: DeliveryFormValues) => {
    try {
      const orderPayload = {
        items,
        totalAmount: total,
        discountAmount: discount,
        deliveryFee: deliveryFee,
        address: data.address,
        paymentMethod: paymentMethod,
        deliverySlot: deliverySlot,
        phone: data.phone,
        name: data.name,
      };

      const newOrder = await ordersService.create(orderPayload);
      setPlacedOrder(newOrder);
      
      // Clear Cart state
      clear();
      
      toast.success('Закази шумо бо муваффақият тасдиқ шуд!');
      setStep(4); // Navigate to success page
    } catch (err) {
      toast.error('Дар вақти тасдиқи заказ хатогӣ рӯй дод.');
    }
  };

  // If cart is empty and we are not on success screen, send back
  if (items.length === 0 && step !== 4) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400 gap-5 select-none text-center">
        <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-300">
          <ShoppingBag size={48} />
        </div>
        <h2 className="font-extrabold text-slate-700 text-lg">Сабад холӣ аст</h2>
        <Link href="/catalog" className="px-8 py-3 bg-primary text-white rounded-full font-bold text-sm">
          Ба каталог баргардед
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      
      {/* Title */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Оформление заказа</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Расмии фармоиш
        </h1>
      </div>

      {/* Step Indicator dots */}
      {step !== 4 && (
        <div className="flex items-center justify-between bg-white border border-slate-100 p-4 rounded-3xl gap-2 overflow-x-auto scrollbar-none">
          {[
            { num: 1, text: 'Сабад' },
            { num: 2, text: 'Маълумоти шахсӣ' },
            { num: 3, text: 'Усули пардохт' },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-2 flex-shrink-0">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-xs transition-colors ${
                  step === s.num
                    ? 'bg-primary text-white'
                    : step > s.num
                    ? 'bg-primary/20 text-primary'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step > s.num ? <Check size={12} className="stroke-[3]" /> : s.num}
              </div>
              <span
                className={`text-xs font-bold transition-colors ${
                  step === s.num ? 'text-slate-800' : 'text-slate-400'
                }`}
              >
                {s.text}
              </span>
              {s.num < 3 && <div className="h-0.5 w-8 md:w-16 bg-slate-100 rounded-full" />}
            </div>
          ))}
        </div>
      )}

      {/* Main content area splits */}
      {step !== 4 ? (
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Left panel: active wizard form view */}
          <div className="flex-1 w-full bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            
            {/* Step 1: Cart Items Review */}
            {step === 1 && (
              <div className="flex flex-col gap-5">
                <h3 className="font-extrabold text-slate-800 text-base border-b pb-2">Рӯйхати маҳсулот</h3>
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4 justify-between py-2 border-b border-slate-50 last:border-b-0">
                      <div className="flex items-center gap-3">
                        <img src={item.product.image} alt="product" className="w-12 h-12 object-cover rounded-xl border border-slate-100" />
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-800">{item.product.name}</span>
                          <span className="text-xs text-slate-400">{item.product.weight} {item.product.unit} × {item.quantity}</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-slate-800">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <Button onClick={handleNextStep} className="w-fit mt-4">
                  <span>Идома додан</span>
                  <ArrowRight size={14} className="ml-1.5" />
                </Button>
              </div>
            )}

            {/* Step 2: Personal Details */}
            {step === 2 && (
              <form onSubmit={handleSubmit(handleNextStep)} className="flex flex-col gap-5">
                <h3 className="font-extrabold text-slate-800 text-base border-b pb-2">Маълумоти шахсӣ</h3>
                
                <div className="flex flex-col gap-4 max-w-md">
                  <Input
                    label="Номи пурра"
                    placeholder="Номи худро нависед"
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  
                  <Input
                    label="Рақами телефон"
                    placeholder="+992 XX XXX XX XX"
                    error={errors.phone?.message}
                    {...register('phone')}
                  />

                  <Input
                    label="Суроғаи мавзеъ"
                    placeholder="кӯча, ноҳия, бино, хона"
                    error={errors.address?.message}
                    {...register('address')}
                  />
                </div>

                {/* Delivery Time Option Slots */}
                <div className="flex flex-col gap-3 mt-2">
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Вақти таҳвил:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { value: 'Иҷро(2-3 соат) 10:00-14:00', title: 'Иҷро (2-3 соат)', desc: '10:00 - 14:00' },
                      { value: 'Фарда (10:00-14:00)', title: 'Фардо', desc: '10:00 - 14:00' },
                      { value: 'Фарда (16:00-20:00)', title: 'Фардо', desc: '16:00 - 20:00' },
                    ].map((slot) => (
                      <label
                        key={slot.value}
                        className={`flex flex-col gap-1 p-3.5 rounded-2xl border cursor-pointer hover:border-primary transition-all ${
                          deliverySlot === slot.value
                            ? 'border-primary bg-primary-50/20 text-primary-950 font-bold'
                            : 'border-slate-100 bg-slate-50/50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="deliverySlot"
                            checked={deliverySlot === slot.value}
                            onChange={() => setDeliverySlot(slot.value)}
                            className="text-primary w-4 h-4"
                          />
                          <span className="text-xs font-extrabold">{slot.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-semibold pl-6">{slot.desc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <Button type="button" variant="outline" onClick={handlePrevStep}>
                    <ArrowLeft size={14} className="mr-1.5" />
                    <span>Бозгашт</span>
                  </Button>
                  <Button type="submit">
                    <span>Идома додан</span>
                    <ArrowRight size={14} className="ml-1.5" />
                  </Button>
                </div>
              </form>
            )}

            {/* Step 3: Payment Choice */}
            {step === 3 && (
              <div className="flex flex-col gap-5">
                <h3 className="font-extrabold text-slate-800 text-base border-b pb-2">Усули пардохт</h3>
                
                <div className="flex flex-col gap-3 max-w-md">
                  {[
                    { value: 'Пардохт ҳангоми гирифтани заказ (Нақдӣ)', title: 'Пардохт ҳангоми гирифтани заказ (Нақдӣ)', icon: <Wallet size={18} /> },
                    { value: 'Пардохт бо корт (Visa / MasterCard)', title: 'Пардохт бо корт (Visa / MasterCard)', icon: <CreditCard size={18} /> },
                    { value: 'Онлайн банкинг, Click, Сомбонк', title: 'Онлайн банкинг, Click, Сомбонк', icon: <Landmark size={18} /> },
                  ].map((pm) => (
                    <label
                      key={pm.value}
                      className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer hover:border-primary transition-all ${
                        paymentMethod === pm.value
                          ? 'border-primary bg-primary-50/20 text-primary-950 font-bold'
                          : 'border-slate-100 bg-slate-50/50 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === pm.value}
                          onChange={() => setPaymentMethod(pm.value)}
                          className="text-primary w-4 h-4"
                        />
                        <span className="text-xs font-semibold">{pm.title}</span>
                      </div>
                      <div className="text-primary">{pm.icon}</div>
                    </label>
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <Button type="button" variant="outline" onClick={handlePrevStep}>
                    <ArrowLeft size={14} className="mr-1.5" />
                    <span>Бозгашт</span>
                  </Button>
                  <Button onClick={handleSubmit(onPlaceOrderSubmit)}>
                    <Check size={14} className="mr-1.5" />
                    <span>Тасдиқ кардан</span>
                  </Button>
                </div>
              </div>
            )}

          </div>

          {/* Right panel: Sticky billing totals summary card */}
          <div className="w-full lg:w-[350px] bg-white border border-slate-100 p-5 rounded-3xl shadow-sm sticky top-24 select-none flex flex-col gap-4">
            <h3 className="font-extrabold text-slate-800 text-sm pl-1 border-b border-slate-50 pb-2">Закази шумо</h3>
            
            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-xs text-slate-500 font-semibold">
                  <span className="line-clamp-1 w-2/3">{item.product.name} ({item.product.weight} {item.product.unit})</span>
                  <span>{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="h-px bg-slate-100" />

            <div className="flex flex-col gap-2 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Маҳсулотҳо:</span>
                <span className="font-extrabold text-slate-800">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500">
                  <span>Тахфиф:</span>
                  <span className="font-extrabold">- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Таҳвил:</span>
                <span className="font-extrabold text-slate-800">
                  {deliveryFee === 0 ? 'Ройгон' : formatPrice(deliveryFee)}
                </span>
              </div>
              
              <div className="h-px bg-slate-100 my-2" />
              
              <div className="flex justify-between text-sm font-extrabold text-slate-800">
                <span>Ҷамъ:</span>
                <span className="text-primary text-base">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* Step 4: Placing order success screen */
        <div className="bg-white border border-slate-100 rounded-[32px] p-8 md:p-12 shadow-md text-center max-w-xl mx-auto flex flex-col items-center gap-6 select-none mt-6">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle size={44} className="stroke-[2.5]" />
          </div>
          
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Муваффақият! Фармоиш қабул шуд</h2>
            <p className="text-sm text-slate-500 font-semibold">
              Рақами фармоиш: <span className="text-primary font-bold">{placedOrder?.orderNumber}</span>
            </p>
            <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
              Ташаккур барои фармоишатон дар Эко Маркет! Ассистент ё оператори мо ба наздикӣ бо рақами <span className="text-slate-600 font-bold">{placedOrder?.phone}</span> бо шумо дар тамос хоҳад шуд.
            </p>
          </div>

          <div className="h-px w-full bg-slate-100" />

          <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
            <button
              onClick={() => router.push('/profile')}
              className="px-6 py-3 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Дидани фармоишҳо
            </button>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-full font-bold text-xs transition-colors cursor-pointer"
            >
              Ба саҳифаи асосӣ
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
