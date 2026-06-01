'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProduct, usePopularProducts } from '@/hooks/useProducts';
import useCart from '@/hooks/useCart';
import useFavorites from '@/hooks/useFavorites';
import StarRating from '@/components/ui/StarRating';
import Badge from '@/components/ui/Badge';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import ProductCard from '@/components/product/ProductCard';
import { formatPrice } from '@/lib/utils';
import { 
  Heart, 
  ArrowLeftRight, 
  ShoppingBag, 
  Zap, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  Play, 
  ZoomIn,
  MessageSquare,
  ChevronDown
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const { data: product, isLoading, error } = useProduct(slug);
  const { data: similarProducts = [] } = usePopularProducts();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [activeImg, setActiveImg] = useState('');
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews' | 'delivery'>('desc');
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', transform: 'scale(1)', transformOrigin: '0% 0%' });
  
  // Local quantity state
  const [qty, setQty] = useState(1);
  const [weightOption, setWeightOption] = useState('1');

  // Reviews dynamic local state
  const [localReviews, setLocalReviews] = useState<{ id: string; name: string; rating: number; comment: string; date: string; avatar?: string }[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImg(product.image);
      setLocalReviews(product.reviews || []);
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className="max-w-[95%] 2xl:max-w-[1680px] mx-auto py-12 flex flex-col gap-6 animate-pulse select-none">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-1/2 aspect-square bg-slate-200 rounded-[32px]" />
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="h-4 bg-slate-200 w-1/4 rounded-full" />
            <div className="h-10 bg-slate-200 w-3/4 rounded-full" />
            <div className="h-6 bg-slate-200 w-1/3 rounded-full" />
            <div className="h-32 bg-slate-200 w-full rounded-[24px]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20 select-none flex flex-col items-center gap-4">
        <span className="text-5xl">⚠️</span>
        <h2 className="text-xl font-bold text-slate-700">Маҳсулот ёфт нашуд</h2>
        <button
          onClick={() => router.push('/catalog')}
          className="px-6 py-2.5 bg-primary text-white rounded-full text-xs font-bold shadow-md hover:bg-primary-700 cursor-pointer"
        >
          Ба каталог баргардед
        </button>
      </div>
    );
  }

  const isFav = isFavorite(product.id);

  const handleAddToCart = () => {
    const finalQty = qty * parseFloat(weightOption);
    addItem(product, finalQty);
    toast.success(`${product.name} (${finalQty} ${product.unit}) ба сабад илова шуд!`);
  };

  const handleQuickBuy = () => {
    const finalQty = qty * parseFloat(weightOption);
    addItem(product, finalQty);
    router.push('/checkout');
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
    if (!isFav) {
      toast.success(`${product.name} ба дӯстдоштаҳо илова шуд!`, { icon: '❤️' });
    }
  };

  // Main image mouse zoom handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      transform: 'scale(2.2)',
      transformOrigin: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', transform: 'scale(1)', transformOrigin: '0% 0%' });
  };

  // Rating review submit
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error('Лутфан ном ва шарҳи худро нависед.');
      return;
    }

    const newRev = {
      id: 'rev-' + Date.now(),
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString(),
    };

    setLocalReviews([newRev, ...localReviews]);
    toast.success('Шарҳи шумо бо муваффақият илова шуд!');
    setReviewName('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  // Review statistics calculations
  const totalReviewsCount = localReviews.length;
  const averageRating = totalReviewsCount > 0
    ? parseFloat((localReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviewsCount).toFixed(1))
    : product.rating;

  const starDistribution = {
    5: localReviews.filter((r) => r.rating === 5).length + (product.id === 'prod-6' ? 114 : 0),
    4: localReviews.filter((r) => r.rating === 4).length + (product.id === 'prod-6' ? 10 : 0),
    3: localReviews.filter((r) => r.rating === 3).length + (product.id === 'prod-6' ? 3 : 0),
    2: localReviews.filter((r) => r.rating === 2).length + (product.id === 'prod-6' ? 1 : 0),
    1: localReviews.filter((r) => r.rating === 1).length + (product.id === 'prod-6' ? 0 : 0),
  };
  const distributionTotal = Object.values(starDistribution).reduce((sum, c) => sum + c, 0) || 1;

  return (
    <div className="flex flex-col gap-10 select-none">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2 select-none">
        <span onClick={() => router.push('/')} className="hover:text-primary cursor-pointer">Асосӣ</span>
        <span>/</span>
        <span onClick={() => router.push('/catalog')} className="hover:text-primary cursor-pointer">Каталог</span>
        <span>/</span>
        <span className="text-primary font-bold">{product.name}</span>
      </div>

      {/* Main product structure */}
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          
          {/* Main Zoom Frame */}
          <div className="relative aspect-square w-full rounded-[32px] overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full h-full relative cursor-zoom-in"
            >
              <img
                src={activeImg}
                alt={product.name}
                style={zoomStyle}
                className="w-full h-full object-cover transition-transform duration-100 ease-out"
              />
            </div>
            
            {/* Badges overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
              {product.originalPrice && (
                <Badge type="discount" content={`-${product.discountPercent}%`} />
              )}
              {product.isFresh && <Badge type="fresh" content="Тоза ●" />}
            </div>

            {/* Quick buttons overlays */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xs text-slate-700 text-xs font-bold shadow-xs hover:bg-white cursor-pointer select-none">
                <ZoomIn size={14} />
                <span>Зум кунед</span>
              </button>
              <button
                onClick={() => toast('Видео ба наздикӣ илова мешавад!', { icon: '🎬' })}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xs text-slate-700 text-xs font-bold shadow-xs hover:bg-white cursor-pointer select-none"
              >
                <Play size={14} className="fill-current" />
                <span>Видеоро бинед</span>
              </button>
            </div>
          </div>

          {/* Thumbnail list */}
          <div className="flex items-center gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(img)}
                className={`w-18 h-18 rounded-2xl overflow-hidden border-2 transition-all bg-slate-50 cursor-pointer ${
                  activeImg === img ? 'border-primary shadow-xs scale-102' : 'border-slate-100 hover:border-slate-300'
                }`}
              >
                <img src={img} alt="mini" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>

        {/* Right Column: Product details info */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5">
          
          {/* Header titles */}
          <div className="flex flex-col gap-1 border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 gap-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 bg-primary/10 text-primary font-extrabold px-2.5 py-0.5 rounded-full">
                  ТОЗА ●
                </span>
                <StarRating rating={averageRating} count={totalReviewsCount || product.reviewsCount} size={14} />
              </div>
              <span>Код: {product.sku}</span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-3">
              {product.name}
            </h1>
            <p className="text-sm font-semibold text-slate-400 mt-1 uppercase">Маҳсулоти табиӣ ва босифат</p>
          </div>

          {/* Price details */}
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-semibold uppercase pl-0.5">Нарх:</span>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="text-2xl font-extrabold text-slate-800">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-400 font-semibold line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
            
            {product.originalPrice && (
              <span className="bg-red-500 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-sm">
                ТАХФИФ -{product.discountPercent}%
              </span>
            )}
          </div>

          {/* Benefits list */}
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Афзалиятҳо:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
              {(product.benefits || ['100% табиӣ', 'Бе кимиёвиҳо']).map((b, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-600 pl-1">
                  <span className="text-primary font-extrabold text-sm">✓</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Unit selection and purchase block */}
          <div className="flex flex-col gap-4">
            
            {/* Unit options drop */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1 flex-1">
                <span className="text-xs font-semibold text-slate-400 pl-1">Интихоби миқдор:</span>
                <select
                  value={weightOption}
                  onChange={(e) => setWeightOption(e.target.value)}
                  className="bg-slate-50 border border-slate-100 text-slate-700 text-xs font-bold px-3 py-2.5 rounded-xl focus:outline-none focus:bg-white focus:border-primary cursor-pointer w-full"
                >
                  <option value="1">1 {product.unit}</option>
                  <option value="2">2 {product.unit}</option>
                  <option value="5">5 {product.unit}</option>
                  <option value="10">10 {product.unit}</option>
                </select>
              </div>

              {/* Quantity Counter */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-400 pl-1">Миқдор:</span>
                <div className="flex items-center bg-slate-100 rounded-xl p-0.5 shadow-inner">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 focus:outline-none"
                  >
                    —
                  </button>
                  <span className="w-12 text-center text-sm font-extrabold text-slate-800">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 focus:outline-none"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Shopping buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-primary-100 hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <ShoppingBag size={18} />
                <span>Илова ба сабад</span>
              </button>
              <button
                onClick={handleQuickBuy}
                className="flex-1 py-3.5 border-2 border-primary text-primary hover:bg-primary-50 bg-white rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Zap size={18} className="fill-current" />
                <span>Хариди зуд</span>
              </button>
            </div>

            {/* Favorites & Compare actions */}
            <div className="flex items-center gap-4 mt-1 select-none">
              <button
                onClick={handleToggleFavorite}
                className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors ${
                  isFav ? 'text-red-500' : 'text-slate-500 hover:text-primary'
                }`}
              >
                <Heart size={14} className={isFav ? 'fill-current' : ''} />
                <span>Дӯстдошта</span>
              </button>
              <div className="h-4 w-px bg-slate-200" />
              <button
                onClick={() => toast('Маҳсулот ба рӯйхати муқоиса илова шуд!', { icon: '⇄' })}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary cursor-pointer transition-colors"
              >
                <ArrowLeftRight size={14} />
                <span>Муқоиса</span>
              </button>
            </div>

          </div>

          <div className="h-px bg-slate-100" />

          {/* Delivery & Return info badges */}
          <div className="flex flex-col gap-3 text-xs text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-start gap-2.5">
              <Truck size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold text-slate-800">Таҳвил:</span>
                <span>Имрӯз, агар то соати 18:00 фармоиш диҳед. Ройгон аз 300 сомонӣ.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold text-slate-800">Бозгашт:</span>
                <span>Дар давоми 24 соат баргардондан мумкин аст.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold text-slate-800">Кафолати сифат:</span>
                <span>Маҳсулоти 100% табиӣ ва босифат аз хоҷагиҳои боэътимод.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs area: details and specs */}
      <div className="flex flex-col gap-6 mt-8">
        
        {/* Tab triggers */}
        <div className="flex items-center border-b border-slate-100 gap-6">
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 text-sm font-bold transition-all relative cursor-pointer focus:outline-none ${
              activeTab === 'desc' ? 'text-primary' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <span>Тавсифи маҳсулот</span>
            {activeTab === 'desc' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-sm font-bold transition-all relative cursor-pointer focus:outline-none ${
              activeTab === 'specs' ? 'text-primary' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <span>Хусусиятҳо</span>
            {activeTab === 'specs' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-sm font-bold transition-all relative cursor-pointer focus:outline-none ${
              activeTab === 'reviews' ? 'text-primary' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <span>Шарҳҳо ({totalReviewsCount})</span>
            {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </button>
        </div>

        {/* Tab content renders */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          {activeTab === 'desc' && (
            <div className="flex flex-col gap-4 text-sm text-slate-600 leading-relaxed max-w-3xl pl-1">
              <p>{product.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-100 font-semibold text-xs">
                  Калория: {product.sku === 'APPLE-001' ? '52 ккал' : '45 ккал'}
                </span>
                <span className="bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-100 font-semibold text-xs">
                  Витаминҳо: A, C, E
                </span>
                <span className="bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-100 font-semibold text-xs">
                  Минералҳо: Калий, Магний
                </span>
                <span className="bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl border border-slate-100 font-semibold text-xs">
                  Намӣ: 85%
                </span>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="w-full max-w-xl pl-1 overflow-hidden">
              <table className="w-full text-xs font-semibold text-slate-600">
                <tbody>
                  {Object.entries(product.characteristics || {}).map(([key, val], idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50/50' : ''}>
                      <td className="py-2.5 px-4 font-bold text-slate-400 w-1/3">{key}</td>
                      <td className="py-2.5 px-4 text-slate-700">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="flex flex-col gap-8">
              
              {/* Review Statistics Summary */}
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="flex flex-col gap-1 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 min-w-[150px]">
                  <span className="text-3xl font-extrabold text-slate-800">{averageRating}</span>
                  <StarRating rating={averageRating} size={14} />
                  <span className="text-[10px] text-slate-400 font-semibold mt-1">
                    {totalReviewsCount} баҳогузорӣ
                  </span>
                </div>

                {/* Rating Distribution Bars */}
                <div className="flex-1 flex flex-col gap-1.5 w-full">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = starDistribution[stars as keyof typeof starDistribution] || 0;
                    const percent = Math.round((count / distributionTotal) * 100);
                    return (
                      <div key={stars} className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                        <span className="w-3 text-right">{stars}★</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${percent}%` }}
                            className="h-full bg-amber-400 rounded-full"
                          />
                        </div>
                        <span className="w-8 text-right text-slate-400">{count} ({percent}%)</span>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-xs shadow-sm cursor-pointer select-none"
                >
                  Шарҳ навиштан
                </button>
              </div>

              {/* Review Input Box Form */}
              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col gap-4 max-w-xl">
                  <h4 className="font-extrabold text-sm text-slate-700">Шарҳи нав нависед</h4>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-slate-600">Ном:</span>
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Номи худро нависед"
                      className="bg-white border border-slate-100 rounded-xl px-4 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-slate-600">Баҳодиҳӣ (Ситораҳо):</span>
                    <div className="flex gap-1.5 text-xl cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className={star <= reviewRating ? 'text-amber-400' : 'text-slate-200'}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-slate-600">Шарҳ:</span>
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={3}
                      placeholder="Фикри худро дар бораи маҳсулот нависед"
                      className="bg-white border border-slate-100 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-fit px-6 py-2.5 bg-primary hover:bg-primary-700 text-white rounded-full font-bold text-xs cursor-pointer shadow-xs"
                  >
                    Илова кардан
                  </button>
                </form>
              )}

              {/* Reviews List */}
              <div className="flex flex-col gap-4 divide-y divide-slate-100">
                {localReviews.length === 0 ? (
                  <p className="text-slate-400 text-xs py-4 pl-1">Барои ин маҳсулот то ҳол шарҳе нест. Аввалин шуда шарҳ нависед!</p>
                ) : (
                  localReviews.map((rev) => (
                    <div key={rev.id} className="pt-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          {rev.avatar ? (
                            <img src={rev.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-bold uppercase select-none">
                              {rev.name.substring(0, 1)}
                            </div>
                          )}
                          <span className="text-sm font-bold text-slate-800">{rev.name}</span>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">
                          {new Date(rev.date).toLocaleDateString('tg-TJ')}
                        </span>
                      </div>
                      <StarRating rating={rev.rating} size={10} />
                      <p className="text-slate-600 text-xs leading-relaxed max-w-2xl pl-1">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="flex flex-col gap-4 text-xs font-semibold text-slate-600 max-w-2xl pl-1 leading-relaxed">
              <h4 className="font-bold text-sm text-slate-800">Шартҳои расонидан ва пардохти фармоиш:</h4>
              <p>📍 Дастраскунӣ дар дохили шаҳри Душанбе ҳамагӣ дар давоми 60 дақиқа сурат мегирад.</p>
              <p>🚚 Арзиши расонидани стандартӣ 15 сомонӣ мебошад. Барои фармоишҳо аз 300 сомонӣ зиёдтар, таҳвил комилан ройгон аст.</p>
              <p>💳 Шумо метавонед маҳсулотро бо тарзи нақдӣ ҳангоми қабул, ё бо кортҳои Visa/Mastercard ва ҳамчунин тавассути онлайн-бонкҳо пардохт намоед.</p>
            </div>
          )}
        </div>

      </div>

      {/* Similar products carousel */}
      <section className="flex flex-col gap-6 select-none mt-10">
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight pl-1">
          Маҳсулоти монанд
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {similarProducts
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((simProd) => (
              <ProductCard key={simProd.id} product={simProd} />
            ))}
        </div>
      </section>

    </div>
  );
}
