import React from 'react';
import { Calendar } from 'lucide-react';
import { BOOKING_URL } from '@/data/companies';

interface BookingButtonProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'light';
  size?: 'md' | 'lg';
  className?: string;
}

const BookingButton: React.FC<BookingButtonProps> = ({
  label = 'Book Now',
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  const sizes = {
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };
  const variants = {
    primary: 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/30',
    secondary: 'bg-black hover:bg-orange-500 text-white',
    light: 'bg-white/10 hover:bg-white/20 backdrop-blur text-white border border-white/30',
  };
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-semibold rounded-full transition-all hover:scale-105 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <Calendar size={size === 'lg' ? 18 : 16} />
      {label}
    </a>
  );
};

export default BookingButton;
