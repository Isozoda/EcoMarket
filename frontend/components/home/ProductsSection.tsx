import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import { usePopularProducts, useProducts } from '../../hooks/useProducts';
import { ProductCardSkeleton } from '../ui/Skeleton';

interface ProductsSectionProps {
  title: string;
  categoryFilter?: string;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ title, categoryFilter }) => {
  // Query popular products if no filter, otherwise query category-specific products
  const popularQuery = usePopularProducts();
  const categoryQuery = useProducts(categoryFilter ? { category: categoryFilter } : undefined);

  const query = categoryFilter ? categoryQuery : popularQuery;
  const { data: products = [], isLoading } = query;

  const displayProducts = products.slice(0, 6);

  return (
    <section className="flex flex-col gap-6 select-none mt-6">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">
          {title}
        </h2>
        <Link
          href={categoryFilter ? `/catalog?category=${categoryFilter}` : '/catalog'}
          className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-primary hover:text-primary-700 transition-colors"
        >
          <span>Ҳамааш</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </section>
  );
};
export default ProductsSection;
