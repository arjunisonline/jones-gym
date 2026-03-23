import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-white/10 bg-white/5 backdrop-blur-xl',
        'transition-all duration-300',
        hover && 'hover:bg-white/8 hover:border-white/20 hover:shadow-glass',
        className
      )}
    >
      {children}
    </div>
  );
}
