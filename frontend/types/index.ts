export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  category: string;
  weight: string;
  unit: string; // e.g. "кг", "гр", "литр", "шт"
  isFresh?: boolean;
  isNew?: boolean;
  discountPercent?: number;
  description: string;
  stock: number;
  sku: string;
  characteristics?: Record<string, string>;
  benefits?: string[];
  reviews?: Review[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // Emoji or Lucide icon name
  count?: number;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  birthDate?: string;
  city?: string;
  address?: string;
  gender?: 'Мард' | 'Зан';
  bonuses: number;
  avatar?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Дар роҳ' | 'Расонида шуд' | 'Бекор шуд';
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  deliveryFee: number;
  address: string;
  paymentMethod: string;
  deliverySlot: string;
  phone: string;
  name: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: string;
  expiryDate: string;
}
