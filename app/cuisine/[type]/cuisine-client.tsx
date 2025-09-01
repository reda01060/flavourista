'use client';

import { motion } from 'framer-motion';
import { CuisineContent } from '@/components/cuisine/cuisine-content';

export default function CuisineClientPage({ cuisineType }: { cuisineType: string }) {
  return (
    <motion.div
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <main className="pt-20">
        <CuisineContent cuisineType={cuisineType} />
      </main>
    </motion.div>
  );
}