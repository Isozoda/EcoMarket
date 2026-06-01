'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSendOtp, useVerifyOtp } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Phone, CheckCircle, ArrowRight, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  
  // Login phase: 'phone' | 'otp'
  const [phase, setPhase] = useState<'phone' | 'otp'>('phone');
  
  // Form states
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // OTP states
  const [otpCodes, setOtpCodes] = useState<string[]>(Array(6).fill(''));
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [resendTimer, setResendTimer] = useState(59);

  // Mutations
  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();

  // Reset timer on resend phase
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((t) => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phase, resendTimer]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');

    // Tajik phone validate: e.g. +992 or 9 digits
    const cleaned = phone.replace(/\s+/g, '');
    if (!cleaned || cleaned.length < 9) {
      setPhoneError('Лутфан рақами телефони дурустро ворид кунед (на камтар аз 9 рақам)');
      return;
    }

    try {
      const fullPhone = cleaned.startsWith('+992') ? cleaned : `+992${cleaned}`;
      await sendOtpMutation.mutateAsync(fullPhone);
      toast.success('Рамзи тасдиқ фиристода шуд! Истифода кунед: 111111');
      setPhase('otp');
      setResendTimer(59);
    } catch (err) {
      toast.error('Фиристодани рамзи тасдиқ хато рафт.');
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    try {
      const fullPhone = phone.startsWith('+992') ? phone : `+992${phone}`;
      await sendOtpMutation.mutateAsync(fullPhone);
      toast.success('Рамзи тасдиқ аз нав фиристода шуд!');
      setResendTimer(59);
      setOtpCodes(Array(6).fill(''));
    } catch (err) {
      toast.error('Аз нав фиристодани рамз хато рафт.');
    }
  };

  // Focus shifting helper for OTP input boxes
  const handleOtpChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return; // Only allow numbers
    
    const newCodes = [...otpCodes];
    newCodes[index] = val.substring(val.length - 1); // Get last digit
    setOtpCodes(newCodes);

    // Shift focus forward
    if (val && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Shift focus backward on backspace
    if (e.key === 'Backspace' && !otpCodes[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalCode = otpCodes.join('');
    if (finalCode.length !== 6) {
      toast.error('Лутфан рамзи тасдиқро пурра ворид кунед (6 хона)');
      return;
    }

    try {
      const fullPhone = phone.startsWith('+992') ? phone : `+992${phone}`;
      await verifyOtpMutation.mutateAsync({ phone: fullPhone, code: finalCode });
      toast.success('Хуш омадед! Шумо бо муваффақият ворид шудед.');
      router.push('/profile');
    } catch (err: any) {
      toast.error(err.message || 'Рамзи тасдиқ нодуруст аст.');
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-[32px] p-6 md:p-8 shadow-md select-none">
      
      {phase === 'phone' ? (
        /* Phone input page form */
        <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-5">
          <div className="text-center">
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Воридшавӣ</h2>
            <p className="text-xs text-slate-400 mt-1">Рақами телефони худро ворид кунед, то рамзи тасдиқро гиред</p>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <Input
              label="Рақами телефон"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+992 XX XXX XX XX"
              error={phoneError}
              icon={<Phone size={16} />}
            />
          </div>

          <Button
            type="submit"
            loading={sendOtpMutation.isPending}
            className="w-full mt-2"
          >
            <span>Ворид шудан</span>
            <ArrowRight size={14} className="ml-1.5" />
          </Button>

          {/* Social icons integrations */}
          <div className="flex flex-col items-center gap-4 mt-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Ё ворид шудан тавассути:
            </span>
            <div className="flex items-center gap-3">
              {['Google', 'Facebook', 'Telegram'].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toast(`${s} ба наздикӣ фаъол мешавад!`)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-2xl cursor-pointer transition-colors shadow-xs"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-100 mt-2" />

          <p className="text-xs font-semibold text-slate-500 text-center">
            Ҳисоб надоред?{' '}
            <Link href="/register" className="text-primary hover:underline font-bold">
              Сабти ном
            </Link>
          </p>
        </form>
      ) : (
        /* OTP code verify page form */
        <form onSubmit={handleOtpVerify} className="flex flex-col gap-5">
          <div className="text-center">
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Рамзи тасдиқ</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-[240px] mx-auto">
              Рамзи тасдиқ ба рақами <span className="text-slate-700 font-bold">{phone}</span> фиристода шуд
            </p>
          </div>

          {/* 6 Digit Input box frames */}
          <div className="flex items-center justify-between gap-2 mt-4 max-w-[280px] mx-auto">
            {otpCodes.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  otpInputsRef.current[idx] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                className="w-10 h-12 bg-slate-50 border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary-50 rounded-xl text-center font-extrabold text-lg text-slate-800 focus:outline-none transition-all duration-150"
              />
            ))}
          </div>

          <div className="flex flex-col items-center gap-1 mt-2 text-xs font-semibold">
            {resendTimer > 0 ? (
              <span className="text-slate-400">
                Боз фиристодан дар ({resendTimer.toString().padStart(2, '0')} сония)
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-primary hover:underline font-bold cursor-pointer"
              >
                Аз нав фиристодани рамз
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setPhase('phone')}
              className="flex-1"
            >
              Ба қафо
            </Button>
            <Button
              type="submit"
              loading={verifyOtpMutation.isPending}
              className="flex-1"
            >
              Тасдиқ кунед
            </Button>
          </div>

        </form>
      )}

    </div>
  );
}
