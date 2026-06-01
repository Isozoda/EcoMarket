import api from '../lib/axios';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from './mockData';
import { Product, Category } from '../types';

let categoryCache: Record<string, string> = {}; // maps category_id -> slug

export const mapBackendProduct = (p: any): Product => {
  const mainImageObj = p.images?.find((img: any) => img.is_main) || p.images?.[0];
  const image = mainImageObj?.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop';
  
  return {
    id: p.id,
    name: p.name_tj,
    slug: p.slug,
    price: parseFloat(p.price),
    originalPrice: p.old_price ? parseFloat(p.old_price) : undefined,
    rating: 4.8,
    reviewsCount: 12 + Math.floor((p.slug.charCodeAt(0) || 0) % 20),
    image,
    images: p.images?.map((img: any) => img.image_url) || [image],
    category: categoryCache[p.category_id] || 'other',
    weight: p.weight_options?.[0] || '1 кг',
    unit: p.unit === 'kg' ? 'кг' : p.unit === 'g' ? 'гр' : p.unit === 'l' ? 'литр' : p.unit === 'piece' ? 'шт' : p.unit === 'pack' ? 'пакет' : p.unit,
    isFresh: p.badge === 'ТОЗА',
    isNew: p.is_new,
    discountPercent: p.discount_percent || undefined,
    description: p.description_tj || '',
    stock: p.stock_quantity,
    sku: p.sku,
    characteristics: {
      'Бренд': p.brand || 'EcoMarket',
      'Кишвари истеҳсол': p.country_of_origin || 'Тоҷикистон',
      'Мӯҳлати нигоҳдорӣ': p.shelf_life_days ? `${p.shelf_life_days} рӯз` : '30 рӯз',
    },
    benefits: ['100% табиӣ', 'Маҳсулоти маҳаллӣ', 'Бе маводи кимиёвӣ'],
  };
};

export const mapBackendCategory = (c: any): Category => {
  return {
    id: c.id,
    name: c.name_tj,
    slug: c.slug,
    icon: c.icon_url || '📦',
    image: c.image_url || undefined,
  };
};

export const productsService = {
  getAll: async (params?: { category?: string; search?: string }) => {
    try {
      // Ensure category cache is loaded
      if (Object.keys(categoryCache).length === 0) {
        try {
          const catsRes = await api.get('/categories');
          const cats = catsRes.data.data;
          cats.forEach((c: any) => {
            categoryCache[c.id] = c.slug;
          });
        } catch (e) {
          console.warn('Failed to load categories for cache', e);
        }
      }
      
      const queryParams = { ...params };
      if (queryParams.category === 'all') {
        delete queryParams.category;
      }
      
      const response = await api.get('/products', { params: queryParams });
      const productsData = response.data.data;
      return productsData.map((p: any) => mapBackendProduct(p)) as Product[];
    } catch (error) {
      console.warn('API connection failed. Falling back to mock products.', error);
      let products = [...MOCK_PRODUCTS];
      if (params?.category && params.category !== 'all') {
        products = products.filter(p => p.category === params.category);
      }
      if (params?.search) {
        const query = params.search.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query)
        );
      }
      return products;
    }
  },

  getBySlug: async (slug: string) => {
    try {
      // Ensure category cache is loaded
      if (Object.keys(categoryCache).length === 0) {
        try {
          const catsRes = await api.get('/categories');
          const cats = catsRes.data.data;
          cats.forEach((c: any) => {
            categoryCache[c.id] = c.slug;
          });
        } catch {}
      }

      const response = await api.get(`/products/${slug}`);
      return mapBackendProduct(response.data.data);
    } catch (error) {
      console.warn(`API connection failed for product slug "${slug}". Falling back to mock product.`, error);
      const found = MOCK_PRODUCTS.find(p => p.slug === slug);
      if (!found) throw new Error('Product not found');
      return found;
    }
  },

  getPopular: async () => {
    try {
      // Ensure category cache is loaded
      if (Object.keys(categoryCache).length === 0) {
        try {
          const catsRes = await api.get('/categories');
          const cats = catsRes.data.data;
          cats.forEach((c: any) => {
            categoryCache[c.id] = c.slug;
          });
        } catch {}
      }

      const response = await api.get('/products/popular');
      const productsData = response.data.data;
      return productsData.map((p: any) => mapBackendProduct(p)) as Product[];
    } catch (error) {
      console.warn('API connection failed. Falling back to popular mock products.', error);
      return MOCK_PRODUCTS.slice(0, 8);
    }
  },

  search: async (q: string) => {
    try {
      // Ensure category cache is loaded
      if (Object.keys(categoryCache).length === 0) {
        try {
          const catsRes = await api.get('/categories');
          const cats = catsRes.data.data;
          cats.forEach((c: any) => {
            categoryCache[c.id] = c.slug;
          });
        } catch {}
      }

      const response = await api.get('/products', { params: { search: q } });
      const productsData = response.data.data;
      return productsData.map((p: any) => mapBackendProduct(p)) as Product[];
    } catch (error) {
      console.warn('API connection failed. Falling back to search mock products.', error);
      const query = q.toLowerCase();
      return MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(query));
    }
  },

  getCategories: async () => {
    try {
      const response = await api.get('/categories');
      const cats = response.data.data;
      cats.forEach((c: any) => {
        categoryCache[c.id] = c.slug;
      });
      return cats.map((c: any) => mapBackendCategory(c)) as Category[];
    } catch (error) {
      console.warn('API connection failed. Falling back to mock categories.', error);
      return MOCK_CATEGORIES;
    }
  }
};
