'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Award, TrendingUp } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { AnimatedButton } from '@/components/ui/animated-button';
import { FloatingBadge } from '@/components/ui/floating-badge';
import { COPY } from '@/lib/constants';

const iconMap = {
  'Years of Excellence': Trophy,
  'Satisfied Members': Users,
  'Certified Trainers': Award,
  'Member Satisfaction': TrendingUp,
};

export function GuaranteeSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="guarantee" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <FloatingBadge variant="primary" className="mb-4 inline-block">
            {COPY.guarantee.badge}
          </FloatingBadge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{COPY.guarantee.headline}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {COPY.guarantee.description}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {COPY.guarantee.reasons.map((reason, index) => {
            const Icon = iconMap[reason.label as keyof typeof iconMap] || Trophy;
            return (
              <motion.div key={index} variants={itemVariants}>
                <GlassCard className="p-8 text-center hover:border-primary/50 transition-colors">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/20 rounded-full">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {reason.stat}
                  </div>
                  <div className="text-muted-foreground">{reason.label}</div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <AnimatedButton size="lg">Join Jones Gym Today</AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
}
