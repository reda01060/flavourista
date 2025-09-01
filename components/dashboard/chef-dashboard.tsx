'use client';

import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ChefStats } from '@/components/features/chef/chef-stats';
import { OrderManagement } from '@/components/features/chef/order-management';
import { MenuManagement } from '@/components/features/chef/menu-management';
import { ChefAnalytics } from '@/components/features/chef/chef-analytics';
import { RootState } from '@/store/store';
import { useTranslation } from '@/hooks/use-translation';

export function ChefDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-3xl md:text-4xl font-bold">
            {t('chef.welcome', { name: user?.fullName?.split(' ')[0] || 'Chef' })}
          </h1>
          <p className="text-muted-foreground text-lg">
            {user?.cateringName && (
              <span className="gradient-text font-semibold">{user.cateringName}</span>
            )}
            {' • '}{t('chef.subtitle')}
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ChefStats />
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <OrderManagement />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <MenuManagement />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <ChefAnalytics />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}