'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  children: ReactNode;
  type?: 'fade-in' | 'slide-up' | 'split';
  delay?: number;
  duration?: number;
  className?: string;
}

export function AnimatedText({
  children,
  type = 'fade-in',
  delay = 0,
  duration = 0.6,
  className,
}: AnimatedTextProps) {
  const variants = {
    'fade-in': {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    'slide-up': {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
    split: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.05,
        },
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={variants[type]}
      transition={{ delay, duration }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
