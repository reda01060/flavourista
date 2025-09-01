'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Star, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    title: 'Total Orders',
    value: '156',
    change: '+12%',
    icon: TrendingUp,
    color: 'text-blue-600',
  },
  {
    title: 'Active Customers',
    value: '89',
    change: '+8%',
    icon: Users,
    color: 'text-green-600',
  },
  {
    title: 'Average Rating',
    value: '4.8',
    change: '+0.2',
    icon: Star,
    color: 'text-yellow-600',
  },
  {
    title: 'Monthly Revenue',
    value: '12,450 EGP',
    change: '+15%',
    icon: DollarSign,
    color: 'text-purple-600',
  },
];

export function ChefStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}