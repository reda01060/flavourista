'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

const cuisines = [
  { id: 'egyptian', name: 'Egyptian', nameAr: 'مصري', emoji: '🇪🇬' },
  { id: 'italian', name: 'Italian', nameAr: 'إيطالي', emoji: '🇮🇹' },
  { id: 'oriental', name: 'Oriental', nameAr: 'شرقي', emoji: '🌙' },
  { id: 'asian', name: 'Asian', nameAr: 'آسيوي', emoji: '🥢' },
  { id: 'western', name: 'Western', nameAr: 'غربي', emoji: '🍔' },
  { id: 'seafood', name: 'Seafood', nameAr: 'مأكولات بحرية', emoji: '🐟' },
  { id: 'healthy', name: 'Healthy', nameAr: 'صحي', emoji: '🥗' },
];

export function CuisineNavigation() {
  const { t, currentLanguage } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card border rounded-xl p-6"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        {t('navigation.cuisines')}
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {cuisines.map((cuisine, index) => (
          <motion.div
            key={cuisine.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Link
              href={`/cuisine/${cuisine.id}`}
              className="cuisine-card group p-4 text-center hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {cuisine.emoji}
              </div>
              <h3 className="font-semibold text-sm">
                {currentLanguage === 'ar' ? cuisine.nameAr : cuisine.name}
              </h3>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}