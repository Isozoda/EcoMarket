import { useMutation } from '@tanstack/react-query';
import authService from '../services/auth.service';
import { useAuthStore } from '../store/authStore';

export const useSendOtp = () => {
  return useMutation({
    mutationFn: (phone: string) => authService.sendOtp(phone),
  });
};

export const useVerifyOtp = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation({
    mutationFn: ({ phone, code }: { phone: string; code: string }) =>
      authService.verifyOtp(phone, code),
    onSuccess: (data) => {
      setUser(data.user);
      setToken(data.token);
    },
  });
};

export const useRegister = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation({
    mutationFn: (data: { firstName: string; lastName: string; email: string; phone: string }) =>
      authService.register(data),
    onSuccess: (data) => {
      setUser(data.user);
      setToken(data.token);
    },
  });
};
