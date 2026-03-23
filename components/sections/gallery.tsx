'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';

const galleryImages = [
  {
    id: 1,
    title: 'Free Weights Zone',
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Strength Training',
    src: 'https://images.pexels.com/photos/791763/pexels-photo-791763.jpeg',
  },
  {
    id: 3,
    title: 'Personal Training',
    src: 'https://images.pexels.com/photos/2011377/pexels-photo-2011377.jpeg',
  },
  {
    id: 4,
    title: 'Group Classes',
    src: 'https://images.pexels.com/photos/6339323/pexels-photo-6339323.jpeg',
  },
  {
    id: 5,
    title: 'Modern Facilities',
    src: 'https://images.pexels.com/photos/28320723/pexels-photo-28320723.jpeg',
  },
];

export function GallerySection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Facilities</h2>
          <p className="text-lg text-muted-foreground">
            Experience our state-of-the-art gym environment
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((image) => (
            <motion.div key={image.id} variants={itemVariants}>
              <GlassCard className="overflow-hidden h-64 hover group cursor-pointer">
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300 flex items-end">
                    <div className="p-4 w-full">
                      <h3 className="text-lg font-semibold text-white">{image.title}</h3>
                    </div>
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
