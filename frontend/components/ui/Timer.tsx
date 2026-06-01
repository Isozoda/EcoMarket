import React, { useEffect, useState } from 'react';

interface TimerProps {
  endsAt: string;
}

export const Timer: React.FC<TimerProps> = ({ endsAt }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(endsAt) - +new Date();
      if (difference <= 0) {
        return { hours: '00', minutes: '00', seconds: '00' };
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      return {
        hours: hours.toString().padStart(2, '0'),
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0'),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  return (
    <div className="flex items-center gap-3 select-none">
      <div className="flex flex-col items-center">
        <div className="bg-slate-900 text-white rounded-xl w-11 h-11 flex items-center justify-center font-bold text-sm shadow-md">
          {timeLeft.hours}
        </div>
        <span className="text-[10px] text-slate-500 font-semibold mt-1">Соат</span>
      </div>
      
      <span className="font-bold text-slate-700 -mt-5">:</span>

      <div className="flex flex-col items-center">
        <div className="bg-slate-900 text-white rounded-xl w-11 h-11 flex items-center justify-center font-bold text-sm shadow-md">
          {timeLeft.minutes}
        </div>
        <span className="text-[10px] text-slate-500 font-semibold mt-1">Дақиқа</span>
      </div>

      <span className="font-bold text-slate-700 -mt-5">:</span>

      <div className="flex flex-col items-center">
        <div className="bg-slate-900 text-white rounded-xl w-11 h-11 flex items-center justify-center font-bold text-sm shadow-md">
          {timeLeft.seconds}
        </div>
        <span className="text-[10px] text-slate-500 font-semibold mt-1">Сония</span>
      </div>
    </div>
  );
};
export default Timer;
