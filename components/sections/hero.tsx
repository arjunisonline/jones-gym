'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AnimatedButton } from '@/components/ui/animated-button';
import { COPY } from '@/lib/constants';

export function HeroSection() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Search Header Space (Transparent logic handled globally) */}

      {/* Content - Centered */}
      <div className="relative z-10 container mx-auto flex items-center justify-center px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 text-center max-w-4xl"
        >

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold text-balance leading-tight tracking-tighter"
          >
            <span className="text-foreground">{COPY.hero.headline}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-white/80 text-balance max-w-2xl mx-auto font-light"
          >
            {COPY.hero.subheadline}
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="flex gap-4 justify-center pt-8">
            <a 
              className="text-lg px-12 py-8 rounded-full bg-primary text-white cursor-pointer hover:bg-primary/90 transition-colors shadow-glow" 
              href="#contact"
              onClick={scrollToContact}
            >
              {COPY.hero.cta}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToNext}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-primary hover:text-secondary transition-colors"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}
