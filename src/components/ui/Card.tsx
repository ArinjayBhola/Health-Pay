import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'flat' | 'outline';
}

const Card = ({ children, className, variant = 'default' }: CardProps) => {
  const variants = {
    default: 'bg-white border border-slate-200 shadow-sm',
    flat: 'bg-slate-50 border-none shadow-none',
    outline: 'bg-transparent border border-slate-200 shadow-none',
  };

  return (
    <div className={cn('rounded-xl overflow-hidden', variants[variant], className)}>
      {children}
    </div>
  );
};

export default Card;
