import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for combining Tailwind CSS class names
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility to format price in Tajik Somoni (som.)
export function formatPrice(price: number): string {
  // e.g. 4.50 сом.
  return `${price.toFixed(2)} сом.`;
}

// Utility to format date in Tajik month names
export function formatDate(dateString: string): string {
  const months: Record<number, string> = {
    0: 'Январ',
    1: 'Феврал',
    2: 'Март',
    3: 'Апрел',
    4: 'Май',
    5: 'Июн',
    6: 'Июл',
    7: 'Август',
    8: 'Сентябр',
    9: 'Октябр',
    10: 'Ноябр',
    11: 'Декабр',
  };

  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  } catch (error) {
    return dateString;
  }
}
