'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { ordersService } from '@/services/orders.service';
import { userService } from '@/services/user.service';
import useFavorites from '@/hooks/useFavorites';
import { MOCK_PRODUCTS } from '@/services/mockData';
import { formatPrice, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import ProductCard from '@/components/product/ProductCard';
import { 
  User as UserIcon, 
  ShoppingBag, 
  MapPin, 
  Gift, 
  Bell, 
  Lock, 
  LogOut, 
  Camera, 
  ChevronRight, 
  Calendar,
  Sparkles,
  Ticket,
  Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const { user, setUser, logout, isAuthenticated } = useAuthStore();
  const { favorites } = useFavorites();

  // Selected tab state: 'profile' | 'orders' | 'bonuses' | 'favorites' | 'addresses'
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'bonuses' | 'favorites'>('profile');

  // Orders list state
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  // Profile forms state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [city, setCity] = useState('Душанбе');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState<'Мард' | 'Зан'>('Мард');

  // Redirect to login if unauthenticated
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Load orders history
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const list = await ordersService.getAll();
        setOrders(list);
      } catch (err) {
        console.error(err);
      }
    };
    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Hydrate form states on user load
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setBirthDate(user.birthDate || '');
      setCity(user.city || 'Душанбе');
      setAddress(user.address || '');
      setGender(user.gender || 'Мард');
    }
  }, [user]);

  if (!user) return null;

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Андозаи сурат набояд аз 2МБ зиёд бошад');
        return;
      }
      try {
        const updated = await userService.uploadAvatar(file);
        setUser(updated);
        toast.success('Сурат бо муваффақият навсозӣ шуд!');
      } catch (err) {
        console.error(err);
        toast.error('Хатогӣ ҳангоми боркунии сурат');
      }
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) {
      toast.error('Лутфан номро ворид кунед.');
      return;
    }
    
    try {
      const updated = await userService.updateProfile({
        firstName,
        lastName,
        email,
        phone,
        birthDate,
        city,
        address,
        gender,
      });
      setUser(updated);
      toast.success('Маълумоти шахсӣ бо муваффақият навсозӣ шуд!');
    } catch (err) {
      console.error(err);
      toast.error('Хатогӣ ҳангоми навсозии маълумот');
    }
  };

  const handleLogoutClick = () => {
    if (confirm('Оё мехоҳед аз ҳисоби худ бароед?')) {
      logout();
      toast.success('Шумо аз ҳисоб баромадед.');
      router.push('/login');
    }
  };

  // Filter favorite products from mock lists
  const favoriteProducts = MOCK_PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="flex flex-col gap-6">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2 select-none">
        <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
        <span>/</span>
        <span className="text-primary font-bold">Профил</span>
      </div>

      {/* Main Profile grids */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Left Side: Profile Sidebar Navigation */}
        <aside className="w-full lg:w-[280px] bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex flex-col gap-6 select-none">
          
          {/* User Info Header Summary */}
          <div className="flex items-center gap-3.5 border-b border-slate-50 pb-4">
            <div className="relative w-14 h-14 rounded-full border-2 border-primary-100 flex-shrink-0 group flex items-center justify-center bg-primary/10 select-none">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="user avatar"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-primary font-bold text-lg">
                  {user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
                </span>
              )}
              
              <label
                htmlFor="avatar-upload"
                className="absolute inset-0 bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full"
              >
                <Camera size={14} />
              </label>
              <input
                type="file"
                id="avatar-upload"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h3 className="font-extrabold text-sm text-slate-800 truncate leading-snug">
                {user.firstName} {user.lastName || ''}
              </h3>
              <span className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5 tracking-wider bg-slate-100 px-2 py-0.5 rounded-full w-fit">
                Мизоҷи фаъол
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-0.5">
            {[
              { id: 'profile', text: 'Профили ман', icon: <UserIcon size={16} /> },
              { id: 'orders', text: 'Фармоишҳои ман', icon: <ShoppingBag size={16} /> },
              { id: 'bonuses', text: 'Бонусҳо ва купонҳо', icon: <Gift size={16} /> },
              { id: 'favorites', text: 'Маҳсулотҳои дӯстдошта', icon: <Ticket size={16} /> },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id as any);
                  setSelectedOrder(null);
                }}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === link.id
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {link.icon}
                  <span>{link.text}</span>
                </div>
                <ChevronRight size={14} className="opacity-60" />
              </button>
            ))}
            
            <div className="h-px bg-slate-100 my-2" />
            
            <button
              onClick={handleLogoutClick}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-red-500 hover:bg-red-50 transition-colors cursor-pointer w-full text-left"
            >
              <LogOut size={16} />
              <span>Баромадан аз ҳисоб</span>
            </button>
          </nav>

        </aside>

        {/* Right Side: Tab content renders */}
        <div className="flex-1 w-full bg-white border border-slate-100 rounded-3xl p-6 shadow-sm min-h-[460px]">
          
          {/* Profile details tab content */}
          {activeTab === 'profile' && (
            <form onSubmit={handleUpdateProfile} className="flex flex-col gap-5 select-none">
              <div className="border-b pb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-extrabold text-base text-slate-800">Профили ман</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Маълумоти шахсии худро навсозӣ кунед</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mt-2">
                <Input
                  label="Ном"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Номи худро нависед"
                />
                <Input
                  label="Насаб"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Насаби худро нависед"
                />
                <Input
                  label="Рақами телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+992 XX XXX XX XX"
                />
                <Input
                  label="Почтаи электронӣ"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                />
                <Input
                  label="Санаи таваллуд"
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-600 pl-1">Шаҳр</span>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border bg-white border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary-50 cursor-pointer"
                  >
                    <option value="Душанбе">Душанбе</option>
                    <option value="Хуҷанд">Хуҷанд</option>
                    <option value="Бохтар">Бохтар</option>
                    <option value="Кӯлоб">Кӯлоб</option>
                  </select>
                </div>
                
                <div className="sm:col-span-2">
                  <Input
                    label="Суроғаи асосӣ"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ноҳия, кӯча, хона"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-600 pl-1">Ҷинс</span>
                  <div className="flex gap-4 mt-1">
                    {['Мард', 'Зан'].map((g) => (
                      <label key={g} className="flex items-center gap-2 text-xs font-bold text-slate-600 cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value={g}
                          checked={gender === g}
                          onChange={() => setGender(g as any)}
                          className="text-primary w-4 h-4"
                        />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-fit mt-4">
                Сабт кардани тағйирот
              </Button>
            </form>
          )}

          {/* Orders History tab content */}
          {activeTab === 'orders' && (
            <div className="flex flex-col gap-5 select-none">
              
              {!selectedOrder ? (
                <>
                  <div>
                    <h2 className="font-extrabold text-base text-slate-800">Фармоишҳои ман</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Рӯйхати тамоми фармоишҳои шумо</p>
                  </div>
                  
                  {orders.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 text-xs">Фармоишҳо ёфт нашуданд.</div>
                  ) : (
                    <div className="flex flex-col gap-3 mt-2">
                      {orders.map((o) => (
                        <div
                          key={o.id}
                          onClick={() => setSelectedOrder(o)}
                          className="flex items-center justify-between border border-slate-100 p-4 rounded-2xl hover:bg-slate-50/50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-bold text-xs select-none">
                              #
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-extrabold text-slate-800">{o.orderNumber}</span>
                              <span className="text-[10px] text-slate-400 font-semibold mt-0.5">{formatDate(o.date)}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-6">
                            <div className="hidden sm:flex items-center gap-1.5">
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
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                /* Order detailed view */
                <div className="flex flex-col gap-4 select-none">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-700 w-fit cursor-pointer"
                  >
                    ← Баргаштан
                  </button>

                  <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-3 gap-2 mt-2">
                    <div className="flex items-center gap-3">
                      <h2 className="font-extrabold text-base text-slate-800">
                        Фармоиш {selectedOrder.orderNumber}
                      </h2>
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                        selectedOrder.status === 'Дар роҳ'
                          ? 'bg-amber-100 text-amber-800'
                          : selectedOrder.status === 'Расонида шуд'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {selectedOrder.status}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-semibold">
                      Сана: {formatDate(selectedOrder.date)}
                    </span>
                  </div>

                  {/* Order items lists */}
                  <div className="flex flex-col gap-3 py-2">
                    {selectedOrder.items.map((item: any) => (
                      <div key={item.product.id} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0 text-xs">
                        <div className="flex items-center gap-3">
                          <img src={item.product.image} alt="mini" className="w-10 h-10 object-cover rounded-lg border border-slate-100" />
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800">{item.product.name}</span>
                            <span className="text-slate-400 mt-0.5">{item.product.weight} {item.product.unit} × {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-bold text-slate-800">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Order delivery values details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100 font-semibold text-slate-600 mt-1">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] text-slate-400 uppercase font-bold pl-0.5">Усули пардохт:</span>
                      <span className="text-slate-800">{selectedOrder.paymentMethod}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] text-slate-400 uppercase font-bold pl-0.5">Вақти таҳвил:</span>
                      <span className="text-slate-800">{selectedOrder.deliverySlot}</span>
                    </div>
                    <div className="sm:col-span-2 flex flex-col gap-1">
                      <span className="text-[10px] text-slate-400 uppercase font-bold pl-0.5">Суроға:</span>
                      <span className="text-slate-800">{selectedOrder.address}</span>
                    </div>
                  </div>

                  {/* Total pricing detailed */}
                  <div className="flex flex-col gap-2 items-end justify-end mt-2 text-xs font-semibold text-slate-500 pr-2">
                    <div className="flex gap-8 justify-between w-48">
                      <span>Маҳсулотҳо:</span>
                      <span className="text-slate-800 font-bold">{formatPrice(selectedOrder.totalAmount + selectedOrder.discountAmount - selectedOrder.deliveryFee)}</span>
                    </div>
                    {selectedOrder.discountAmount > 0 && (
                      <div className="flex gap-8 justify-between text-red-500 w-48">
                        <span>Тахфиф:</span>
                        <span className="font-bold">- {formatPrice(selectedOrder.discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex gap-8 justify-between w-48">
                      <span>Таҳвил:</span>
                      <span className="text-slate-800 font-bold">
                        {selectedOrder.deliveryFee === 0 ? 'Ройгон' : formatPrice(selectedOrder.deliveryFee)}
                      </span>
                    </div>
                    <div className="h-px bg-slate-100 w-48 my-1" />
                    <div className="flex gap-8 justify-between text-sm font-extrabold text-slate-800 w-48">
                      <span>Ҷамъ:</span>
                      <span className="text-primary text-base">{formatPrice(selectedOrder.totalAmount)}</span>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* Bonuses & Coupons tab content */}
          {activeTab === 'bonuses' && (
            <div className="flex flex-col gap-6 select-none">
              <div>
                <h2 className="font-extrabold text-base text-slate-800">Бонусҳо ва купонҳо</h2>
                <p className="text-xs text-slate-400 mt-0.5">Купонҳо ва тавозуни бонусҳои шумо</p>
              </div>

              {/* Bonus balance card */}
              <div className="flex flex-col sm:flex-row gap-6 mt-2">
                <div className="bg-linear-to-br from-primary-500 to-primary-700 text-white rounded-[24px] p-6 shadow-md shadow-primary-100 flex-1 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-primary-100 font-semibold uppercase tracking-wider pl-0.5">Бонуси ман</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-black">{user.bonuses}</span>
                      <span className="text-base font-bold">холл (🎁)</span>
                    </div>
                  </div>
                  <Gift size={48} className="text-primary-100 opacity-60" />
                </div>
                
                {/* Active coupon card */}
                <div className="bg-slate-50 border border-slate-100 rounded-[24px] p-6 flex-1 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">Купони фаъол</span>
                    <span className="text-lg font-extrabold text-slate-800 mt-1">Код: ECOM10</span>
                    <span className="text-xs font-semibold text-primary">Тахфифи 10% барои ҳама маҳсулот</span>
                  </div>
                  <Ticket size={40} className="text-primary opacity-30 rotate-12" />
                </div>
              </div>

              {/* Coupon instructions */}
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-xs font-semibold text-slate-500 leading-relaxed pl-1 mt-2">
                <h4 className="font-bold text-slate-800 mb-2">Чӣ гуна бонусро истифода барам?</h4>
                <p className="mb-1">1. Ҳар як холл ба 1 сомонӣ баробар аст.</p>
                <p className="mb-1">2. Бонусҳоро дар вақти оформление кардани заказ метавонед истифода баред.</p>
                <p>3. Купони ECOM10-ро дар сабади харид ворид кунед, то ки тахфифи 10%-ро гиред.</p>
              </div>

            </div>
          )}

          {/* Favorites list tab content */}
          {activeTab === 'favorites' && (
            <div className="flex flex-col gap-5 select-none">
              <div>
                <h2 className="font-extrabold text-base text-slate-800">Маҳсулотҳои дӯстдошта</h2>
                <p className="text-xs text-slate-400 mt-0.5">Маҳсулотҳое, ки шумо захира кардаед</p>
              </div>

              {favoriteProducts.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">Маҳсулоти дӯстдошта ёфт нашуд.</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                  {favoriteProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
