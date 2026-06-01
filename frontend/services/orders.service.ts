import api from '../lib/axios';
import { Order } from '../types';
import { MOCK_ORDERS } from './mockData';

// Keep an in-memory cache of orders to allow checkout state persistence during the session
let localOrdersList: Order[] = [...MOCK_ORDERS];

export const ordersService = {
  getAll: async (): Promise<Order[]> => {
    try {
      const response = await api.get('/orders');
      return response.data;
    } catch (error) {
      console.warn('API orders retrieval failed. Returning cached/mock orders.', error);
      return localOrdersList;
    }
  },

  getById: async (id: string): Promise<Order> => {
    try {
      const response = await api.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`API order details failed for ID ${id}. Returning mock search.`, error);
      const found = localOrdersList.find((o) => o.id === id || o.orderNumber === id);
      if (!found) throw new Error('Заказ ёфт нашуд');
      return found;
    }
  },

  create: async (orderData: {
    items: Order['items'];
    totalAmount: number;
    discountAmount: number;
    deliveryFee: number;
    address: string;
    paymentMethod: string;
    deliverySlot: string;
    phone: string;
    name: string;
  }): Promise<Order> => {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch (error) {
      console.warn('API order placement failed. Simulating local order generation.', error);
      const newOrder: Order = {
        id: 'ord-' + (1246 + localOrdersList.length),
        orderNumber: `#ЭКМ-${1246 + localOrdersList.length}`,
        date: new Date().toISOString(),
        status: 'Дар роҳ',
        items: orderData.items,
        totalAmount: orderData.totalAmount,
        discountAmount: orderData.discountAmount,
        deliveryFee: orderData.deliveryFee,
        address: orderData.address,
        paymentMethod: orderData.paymentMethod,
        deliverySlot: orderData.deliverySlot,
        phone: orderData.phone,
        name: orderData.name,
      };

      // Add to session orders list
      localOrdersList = [newOrder, ...localOrdersList];
      return newOrder;
    }
  },
};
export default ordersService;
