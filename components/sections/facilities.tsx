'use client';

import { motion } from 'framer-motion';
import {
  Dumbbell,
  Droplet,
  Users,
  ParkingCircle,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { COPY } from '@/lib/constants';

const iconMap: Record<number, React.ReactNode> = {
  0: <Dumbbell className="w-8 h-8" />,
  1: <Droplet className="w-8 h-8" />,
  2: <Users className="w-8 h-8" />,
  3: <ParkingCircle className="w-8 h-8" />,
};

export function FacilitiesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="facilities" className="py-20 relative overflow-hidden">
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{COPY.facilities.headline}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {COPY.facilities.description}
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Facilities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {COPY.facilities.items.map((facility, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <GlassCard className="p-8 h-full hover group">
                <div className="flex justify-center mb-4 p-3 rounded-lg bg-primary/20 w-fit group-hover:bg-primary/30 transition-colors">
                  <div className="text-primary">{iconMap[idx]}</div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{facility.title}</h3>
                <p className="text-muted-foreground">{facility.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
