'use client';

import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { DishCard } from '@/components/ui/dish-card';
import { RootState } from '@/store/store';
import { useTranslation } from '@/hooks/use-translation';

export function AgeBasedRecommendations() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { filteredDishes } = useSelector((state: RootState) => state.dishes);
  const { t } = useTranslation();

  if (!user?.ageGroup) return null;

  const ageGroupDishes = filteredDishes.filter(dish => 
    dish.ageGroups.includes(user.ageGroup!)
  ).slice(0, 8);

  if (ageGroupDishes.length === 0) return null;

  const ageGroupTitles = {
    childhood: t('auth.ageGroups.childhood'),
    teenagers: t('auth.ageGroups.teenagers'),
    youth: t('auth.ageGroups.youth'),
    middle_age: t('auth.ageGroups.middleAge'),
    senior: t('auth.ageGroups.senior'),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Recommended for {ageGroupTitles[user.ageGroup]}
        </h2>
        <p className="text-muted-foreground">
          Dishes specially curated for your age group
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ageGroupDishes.map((dish, index) => (
          <motion.div
            key={dish.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <DishCard dish={dish} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}