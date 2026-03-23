'use client';

import { motion } from 'framer-motion';
import { Flame, TrendingUp, Zap, Activity } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { COPY } from '@/lib/constants';

const iconMap: Record<number, React.ReactNode> = {
  0: <TrendingUp className="w-8 h-8" />,
  1: <Flame className="w-8 h-8" />,
  2: <Zap className="w-8 h-8" />,
  3: <Activity className="w-8 h-8" />,
};

export function MethodsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="methods" className="py-20 relative overflow-hidden">
      {/* Decorative Grid Texture */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{COPY.methods.headline}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {COPY.methods.description}
          </p>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Methods Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {COPY.methods.items.map((method, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <GlassCard className="p-8 h-full hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-secondary/20 flex-shrink-0">
                    <div className="text-secondary">{iconMap[idx]}</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                    <p className="text-muted-foreground">{method.description}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
