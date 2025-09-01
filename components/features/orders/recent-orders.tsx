'use client';

import { motion } from 'framer-motion';
import { Clock, CheckCircle, Truck, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockOrders } from '@/lib/mock-data';
import { useTranslation } from '@/hooks/use-translation';

const statusIcons = {
  preparing: Package,
  on_way: Truck,
  delivered: CheckCircle,
};

const statusColors = {
  preparing: 'bg-yellow-100 text-yellow-800',
  on_way: 'bg-blue-100 text-blue-800',
  delivered: 'bg-green-100 text-green-800',
};

export function RecentOrders() {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Recent Orders
          <Button variant="ghost" size="sm">
            {t('common.viewAll')}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockOrders.map((order, index) => {
          const StatusIcon = statusIcons[order.status as keyof typeof statusIcons];
          
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <img
                src={order.image}
                alt={order.dishName}
                className="w-16 h-16 rounded-lg object-cover"
              />
              
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold">{order.dishName}</h4>
                <p className="text-sm text-muted-foreground">by {order.chefName}</p>
                <div className="flex items-center space-x-2">
                  <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {order.status.replace('_', ' ')}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {order.total} EGP
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  {new Date(order.orderTime).toLocaleDateString()}
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}