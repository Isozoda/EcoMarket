import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

interface CounterButtonProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export const CounterButton: React.FC<CounterButtonProps> = ({
  value,
  onChange,
  min = 1,
  max = 99,
  step = 1,
  unit = '',
}) => {
  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const newValue = parseFloat((value - step).toFixed(2));
    if (newValue >= min) {
      onChange(newValue);
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const newValue = parseFloat((value + step).toFixed(2));
    if (newValue <= max) {
      onChange(newValue);
    }
  };

  return (
    <div className="inline-flex items-center bg-slate-100 rounded-full p-1 select-none shadow-inner">
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={handleDecrement}
        disabled={value <= min}
        className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-slate-700 disabled:opacity-50 hover:bg-slate-50 cursor-pointer shadow-sm border border-slate-100 focus:outline-none"
      >
        <Minus size={14} className="stroke-[2.5]" />
      </motion.button>

      <div className="w-16 text-center text-sm font-bold text-slate-800 flex items-center justify-center gap-0.5 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="inline-block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        {unit && <span className="text-xs font-medium text-slate-500">{unit}</span>}
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={handleIncrement}
        disabled={value >= max}
        className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-slate-700 disabled:opacity-50 hover:bg-slate-50 cursor-pointer shadow-sm border border-slate-100 focus:outline-none"
      >
        <Plus size={14} className="stroke-[2.5]" />
      </motion.button>
    </div>
  );
};
export default CounterButton;
