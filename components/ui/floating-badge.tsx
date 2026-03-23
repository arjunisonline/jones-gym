'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FloatingBadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function FloatingBadge({ children, variant = 'primary', className }: FloatingBadgeProps) {
  const variants = {
    primary: 'bg-primary/20 border-primary/50 text-primary',
    secondary: 'bg-secondary/20 border-secondary/50 text-secondary',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium',
        'animate-float',
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
