'use client';

import { motion } from 'framer-motion';
import { Clock, CheckCircle, X, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const orders = [
  {
    id: 'ORD-001',
    customer: 'Sarah Mohamed',
    dish: 'Kebab & Kofta',
    quantity: 2,
    total: 360,
    status: 'pending',
    time: '10 min ago',
  },
  {
    id: 'ORD-002',
    customer: 'Ahmed Ali',
    dish: 'Grilled Chicken',
    quantity: 1,
    total: 180,
    status: 'preparing',
    time: '25 min ago',
  },
  {
    id: 'ORD-003',
    customer: 'Fatma Hassan',
    dish: 'Okra Stew',
    quantity: 3,
    total: 420,
    status: 'ready',
    time: '45 min ago',
  },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  preparing: 'bg-blue-100 text-blue-800',
  ready: 'bg-green-100 text-green-800',
  delivered: 'bg-gray-100 text-gray-800',
};

export function OrderManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Management</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active">Active Orders</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
          
          <TabsContent value="active" className="space-y-4 mt-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{order.id}</h4>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                    {order.status}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{order.dish}</p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {order.quantity} • {order.total} EGP
                    </p>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    {order.time}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  {order.status === 'pending' && (
                    <Button size="sm" className="gradient-bg text-white">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Accept
                    </Button>
                  )}
                  {order.status === 'preparing' && (
                    <Button size="sm" className="gradient-bg text-white">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Mark Ready
                    </Button>
                  )}
                  <Button size="sm" variant="destructive">
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </motion.div>
            ))}
          </TabsContent>
          
          <TabsContent value="completed">
            <p className="text-center text-muted-foreground py-8">
              No completed orders yet.
            </p>
          </TabsContent>
          
          <TabsContent value="cancelled">
            <p className="text-center text-muted-foreground py-8">
              No cancelled orders.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}