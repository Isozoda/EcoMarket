'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRegister } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { UserPlus, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

// Zod Registration Schema
const registerSchema = z.object({
  firstName: z.string().min(2, { message: 'Ном бояд на камтар аз 2 ҳарф бошад' }),
  lastName: z.string().min(2, { message: 'Насаб бояд на камтар аз 2 ҳарф бошад' }),
  email: z.string().email({ message: 'Лутфан почтаи электронии дурустро ворид кунед' }),
  phone: z.string().min(9, { message: 'Рақами телефон бояд на камтар аз 9 рақам бошад' }),
  password: z.string().min(6, { message: 'Парол бояд на камтар аз 6 аломат бошад' }),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'Барои сабти ном шумо бояд шартҳои истифодаро қабул кунед',
  }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      agreeTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await registerMutation.mutateAsync({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
      });

      toast.success('Сабти ном бо муваффақият анҷом ёфт! Хуш омадед.');
      router.push('/profile');
    } catch (err) {
      toast.error('Ҳангоми сабти ном хатогӣ рӯй дод.');
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-[32px] p-6 md:p-8 shadow-md select-none">
      
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        
        <div className="text-center mb-2">
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Сабти ном</h2>
          <p className="text-xs text-slate-400 mt-1">Маълумоти худро барои сабти ном ворид кунед</p>
        </div>

        <Input
          label="Ном"
          placeholder="Номи худро нависед"
          error={errors.firstName?.message}
          {...register('firstName')}
        />

        <Input
          label="Насаб"
          placeholder="Насаби худро нависед"
          error={errors.lastName?.message}
          {...register('lastName')}
        />

        <Input
          label="Почтаи электронӣ"
          type="email"
          placeholder="name@email.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Рақами телефон"
          placeholder="+992 XX XXX XX XX"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Input
          label="Парол"
          type="password"
          placeholder="••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        {/* Checkbox agreement */}
        <div className="flex flex-col gap-1.5 mt-1">
          <label className="flex items-start gap-2.5 text-xs text-slate-500 font-semibold cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 w-4 h-4 text-primary bg-slate-50 border-slate-200 rounded-md focus:ring-primary focus:ring-offset-0 focus:ring-2 cursor-pointer"
              {...register('agreeTerms')}
            />
            <span>Ман бо шартҳои истифода ва сиёсати ҳифзи ҳуқуқ розӣ ҳастам.</span>
          </label>
          {errors.agreeTerms && (
            <span className="text-[10px] font-bold text-red-500 pl-1.5">
              {errors.agreeTerms.message}
            </span>
          )}
        </div>

        <Button
          type="submit"
          loading={registerMutation.isPending}
          className="w-full mt-3"
          icon={<UserPlus size={16} />}
        >
          Сабти ном
        </Button>

        <div className="h-px bg-slate-100 mt-2" />

        <p className="text-xs font-semibold text-slate-500 text-center">
          Аллакай ҳисоб доред?{' '}
          <Link href="/login" className="text-primary hover:underline font-bold">
            Ворид шудан
          </Link>
        </p>

      </form>

    </div>
  );
}
