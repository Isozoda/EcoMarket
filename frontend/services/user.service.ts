import api from '../lib/axios';
import { User } from '../types';
import { mapBackendUser } from './auth.service';

export const userService = {
  getProfile: async (): Promise<User> => {
    try {
      const response = await api.get('/users/me');
      return mapBackendUser(response.data.data);
    } catch (error) {
      console.warn('API getProfile failed. Local client profile will be managed by Zustand.', error);
      throw error;
    }
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    try {
      const backendData = {
        email: data.email,
        first_name: data.firstName,
        last_name: data.lastName,
        date_of_birth: data.birthDate || null,
        city: data.city || null,
        gender: data.gender === 'Мард' ? 'male' : data.gender === 'Зан' ? 'female' : null,
      };
      const response = await api.put('/users/me', backendData);
      return mapBackendUser(response.data.data);
    } catch (error) {
      console.warn('API updateProfile failed. Simulating local state synchronization.', error);
      return data as User;
    }
  },

  uploadAvatar: async (file: File): Promise<User> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/users/me/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return mapBackendUser(response.data.data);
  },
};
export default userService;
