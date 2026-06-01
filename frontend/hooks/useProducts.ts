import { useQuery } from '@tanstack/react-query';
import { productsService } from '../services/products.service';

export const useProducts = (params?: { category?: string; search?: string }) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productsService.getAll(params),
  });
};

export const useProduct = (slug: string) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => productsService.getBySlug(slug),
  });
};

export const usePopularProducts = () => {
  return useQuery({
    queryKey: ['products', 'popular'],
    queryFn: () => productsService.getPopular(),
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => productsService.getCategories(),
  });
};
