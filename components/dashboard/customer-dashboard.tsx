'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { CuisineNavigation } from '@/components/features/cuisine/cuisine-navigation';
import { AgeBasedRecommendations } from '@/components/features/recommendations/age-based-recommendations';
import { SearchAndFilters } from '@/components/features/search/search-and-filters';
import { RecentOrders } from '@/components/features/orders/recent-orders';
import { FavoriteChefs } from '@/components/features/chefs/favorite-chefs';
import { RootState } from '@/store/store';
import { useTranslation } from '@/hooks/use-translation';
import { setDishes } from '@/store/slices/dish-slice';
import { mockDishes } from '@/lib/mock-data';

export function CustomerDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();

  useEffect(() => {
    // Load mock dishes
    dispatch(setDishes(mockDishes));
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="text-3xl md:text-4xl font-bold">
            {t('dashboard.welcome', { name: user?.fullName?.split(' ')[0] || 'User' })}
          </h1>
          <p className="text-muted-foreground text-lg">
            {t('dashboard.subtitle')}
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <SearchAndFilters />
        </motion.div>

        {/* Cuisine Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CuisineNavigation />
        </motion.div>

        {/* Age-Based Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <AgeBasedRecommendations />
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <RecentOrders />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <FavoriteChefs />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}