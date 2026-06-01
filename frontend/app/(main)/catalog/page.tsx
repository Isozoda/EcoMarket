'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import FilterSidebar from '@/components/catalog/FilterSidebar';
import ProductCard from '@/components/product/ProductCard';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import { Grid, List, ChevronLeft, ChevronRight, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

function CatalogPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL State values
  const urlCategory = searchParams.get('category') || 'all';
  const urlSearch = searchParams.get('search') || '';
  const urlPopular = searchParams.get('popular') === 'true';

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('relevant');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Mobile drawer filter toggle
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // 8 items to demonstrate pagination easily

  // Sync category state with URL search param
  useEffect(() => {
    setSelectedCategory(urlCategory);
  }, [urlCategory]);

  // Sync search state with URL search param
  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  const { data: products = [], isLoading } = useProducts({
    category: selectedCategory,
    search: searchQuery,
  });

  const { data: categories = [] } = useCategories();

  // Apply local filtering & sorting
  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    // Filter by category (if category is "discount", filter by discount)
    if (selectedCategory === 'discount') {
      result = result.filter((p) => p.originalPrice !== undefined);
    } else if (selectedCategory === 'new') {
      result = result.filter((p) => p.isNew === true);
    }

    // Filter by price
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filter by brand (if brands selected)
    if (selectedBrands.length > 0) {
      result = result.filter((p) => {
        const brandAttr = p.characteristics?.['Бренд'] || 'Local';
        return selectedBrands.includes(brandAttr);
      });
    }

    // Filter by rating
    if (selectedRating !== null) {
      result = result.filter((p) => p.rating >= selectedRating);
    }

    // Apply popular filter if specified in URL
    if (urlPopular) {
      result = result.slice(0, 6); // Mock popular listings
    }

    // Sorting logic
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, searchQuery, priceRange, selectedBrands, selectedRating, sortBy, urlPopular]);

  // Paginated products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = React.useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, priceRange, selectedBrands, selectedRating, sortBy]);

  const handleSelectCategory = (slug: string) => {
    setSelectedCategory(slug);
    router.push(`/catalog?category=${slug}`);
  };

  const handleToggleBrand = (brandName: string) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brandName));
    } else {
      setSelectedBrands([...selectedBrands, brandName]);
    }
  };

  const handleClearFilters = () => {
    setPriceRange([0, 100]);
    setSelectedBrands([]);
    setSelectedRating(null);
    setSortBy('relevant');
  };

  const getCategoryTitle = () => {
    if (selectedCategory === 'all') return 'Ҳамаи маҳсулот';
    if (selectedCategory === 'discount') return 'Тахфифҳо ва аксияҳо';
    if (selectedCategory === 'new') return 'Маҳсулоти нав';
    const cat = categories.find((c) => c.slug === selectedCategory);
    return cat ? cat.name : 'Каталог';
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Breadcrumbs & Title */}
      <div className="flex flex-col gap-1 select-none">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span>Асосӣ</span>
          <span>/</span>
          <span>Каталог</span>
          {selectedCategory !== 'all' && (
            <>
              <span>/</span>
              <span className="text-primary font-bold">{getCategoryTitle()}</span>
            </>
          )}
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          {getCategoryTitle()}
        </h1>
      </div>

      {/* Main Catalog grid */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* Desktop Sidebar filter */}
        <div className="hidden md:block select-none sticky top-24">
          <FilterSidebar
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            selectedBrands={selectedBrands}
            onToggleBrand={handleToggleBrand}
            selectedRating={selectedRating}
            onSelectRating={setSelectedRating}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Products lists area - flex-1 */}
        <div className="flex-1 w-full flex flex-col gap-6 select-none">
          
          {/* Toolbar panel */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between bg-white border border-slate-100 p-4 rounded-3xl gap-4 shadow-xs">
            <span className="text-xs md:text-sm font-semibold text-slate-500 pl-1">
              {filteredProducts.length} маҳсулот ёфт шуд
            </span>

            <div className="flex items-center gap-3 justify-between sm:justify-end">
              
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="md:hidden flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-600 rounded-full text-xs font-bold transition-all cursor-pointer hover:bg-slate-50"
              >
                <SlidersHorizontal size={14} />
                <span>Филтрҳо</span>
              </button>

              {/* Sorting Selection */}
              <div className="flex items-center gap-2">
                <ArrowUpDown size={14} className="text-slate-400 hidden sm:inline" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-100 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:bg-white focus:border-primary cursor-pointer"
                >
                  <option value="relevant">Мувофиқтарин</option>
                  <option value="price-asc">Арзонтар</option>
                  <option value="price-desc">Қиматтар</option>
                  <option value="rating">Бо рейтинг</option>
                </select>
              </div>

              {/* Grid/List toggles */}
              <div className="hidden sm:flex items-center border border-slate-100 bg-slate-50 p-1 rounded-xl gap-0.5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-primary shadow-xs' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                    viewMode === 'list' ? 'bg-white text-primary shadow-xs' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <List size={16} />
                </button>
              </div>

            </div>
          </div>

          {/* Mobile Filter Drawer Overlay */}
          {mobileFiltersOpen && (
            <div className="md:hidden fixed inset-0 z-50 flex justify-end">
              <div
                onClick={() => setMobileFiltersOpen(false)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
              />
              <div className="relative w-[300px] h-full bg-white shadow-2xl p-5 overflow-y-auto flex flex-col gap-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="font-extrabold text-slate-800">Филтрҳо</h3>
                  <button onClick={() => setMobileFiltersOpen(false)} className="text-xs font-bold text-slate-400 uppercase">
                    Пӯшидан
                  </button>
                </div>
                <FilterSidebar
                  selectedCategory={selectedCategory}
                  onSelectCategory={(slug) => {
                    handleSelectCategory(slug);
                    setMobileFiltersOpen(false);
                  }}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  selectedBrands={selectedBrands}
                  onToggleBrand={handleToggleBrand}
                  selectedRating={selectedRating}
                  onSelectRating={setSelectedRating}
                  onClearFilters={handleClearFilters}
                />
              </div>
            </div>
          )}

          {/* Products Render Grid */}
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(itemsPerPage)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : paginatedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-slate-100 text-slate-400 gap-3">
              <span className="text-4xl">🔍</span>
              <p className="font-bold text-slate-700 text-sm">Ҳеҷ чиз ёфт нашуд</p>
              <p className="text-xs text-slate-400">Филтрҳоро тағйир диҳед ё дархости ҷустуҷӯро навсозӣ кунед.</p>
            </div>
          ) : (
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
                : 'flex flex-col gap-4'
            }>
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 select-none">
              
              {/* Prev Button */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center cursor-pointer transition-colors shadow-xs"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Pages Bullet Lists */}
              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-full font-bold text-xs shadow-xs transition-colors cursor-pointer ${
                      currentPage === pageNum
                        ? 'bg-primary text-white'
                        : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Button */}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center cursor-pointer transition-colors shadow-xs"
              >
                <ChevronRight size={16} />
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px] select-none text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          <span className="text-xs font-semibold text-slate-400 animate-pulse">
            Каталог борборсозӣ мешавад...
          </span>
        </div>
      </div>
    }>
      <CatalogPageContent />
    </Suspense>
  );
}
