'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, ChefHat, Utensils, ShoppingCart, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/use-translation';

interface AdminStats {
  totalUsers: number;
  totalChefs: number;
  totalDishes: number;
  totalOrders: number;
  pendingDishes: number;
  pendingChefs: number;
}

export function AdminDashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalChefs: 0,
    totalDishes: 0,
    totalOrders: 0,
    pendingDishes: 0,
    pendingChefs: 0,
  });
  const [pendingDishes, setPendingDishes] = useState<any[]>([]);
  const [pendingChefs, setPendingChefs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      // Load statistics
      const [usersRes, dishesRes, ordersRes] = await Promise.all([
        supabase.from('users').select('role'),
        supabase.from('dishes').select('status'),
        supabase.from('orders').select('id'),
      ]);

      const users = usersRes.data || [];
      const dishes = dishesRes.data || [];
      const orders = ordersRes.data || [];

      const chefs = users.filter(u => u.role === 'chef');
      const pendingDishesCount = dishes.filter(d => d.status === 'pending').length;
      const pendingChefsCount = chefs.filter((c: any) => !c.approved).length;

      setStats({
        totalUsers: users.length,
        totalChefs: chefs.length,
        totalDishes: dishes.length,
        totalOrders: orders.length,
        pendingDishes: pendingDishesCount,
        pendingChefs: pendingChefsCount,
      });

      // Load pending items
      const [pendingDishesRes, pendingChefsRes] = await Promise.all([
        supabase
          .from('dishes')
          .select('*, users(full_name)')
          .eq('status', 'pending')
          .limit(10),
        supabase
          .from('users')
          .select('*')
          .eq('role', 'chef')
          .is('approved', null)
          .limit(10),
      ]);

      setPendingDishes(pendingDishesRes.data || []);
      setPendingChefs(pendingChefsRes.data || []);
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const approveDish = async (dishId: string) => {
    try {
      await supabase
        .from('dishes')
        .update({ status: 'approved' })
        .eq('id', dishId);
      
      loadAdminData();
    } catch (error) {
      console.error('Error approving dish:', error);
    }
  };

  const rejectDish = async (dishId: string) => {
    try {
      await supabase
        .from('dishes')
        .update({ status: 'rejected' })
        .eq('id', dishId);
      
      loadAdminData();
    } catch (error) {
      console.error('Error rejecting dish:', error);
    }
  };

  const approveChef = async (chefId: string) => {
    try {
      await supabase
        .from('users')
        .update({ approved: true })
        .eq('id', chefId);
      
      loadAdminData();
    } catch (error) {
      console.error('Error approving chef:', error);
    }
  };

  const rejectChef = async (chefId: string) => {
    try {
      await supabase
        .from('users')
        .update({ approved: false })
        .eq('id', chefId);
      
      loadAdminData();
    } catch (error) {
      console.error('Error rejecting chef:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Manage users, chefs, dishes, and monitor platform activity
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6"
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chefs</CardTitle>
            <ChefHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalChefs}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Dishes</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDishes}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalOrders}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Dishes</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pendingDishes}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Chefs</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.pendingChefs}</div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Management Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Tabs defaultValue="dishes" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="dishes">Pending Dishes ({stats.pendingDishes})</TabsTrigger>
            <TabsTrigger value="chefs">Pending Chefs ({stats.pendingChefs})</TabsTrigger>
          </TabsList>

          <TabsContent value="dishes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Dish Approvals</CardTitle>
              </CardHeader>
              <CardContent>
                {pendingDishes.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No pending dishes to review
                  </p>
                ) : (
                  <div className="space-y-4">
                    {pendingDishes.map((dish) => (
                      <div key={dish.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img
                          src={dish.image_url}
                          alt={dish.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 space-y-1">
                          <h4 className="font-semibold">{dish.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            by {dish.users?.full_name} • {dish.price} EGP
                          </p>
                          <p className="text-sm">{dish.description}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            onClick={() => approveDish(dish.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => rejectDish(dish.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chefs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Chef Approvals</CardTitle>
              </CardHeader>
              <CardContent>
                {pendingChefs.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No pending chefs to review
                  </p>
                ) : (
                  <div className="space-y-4">
                    {pendingChefs.map((chef) => (
                      <div key={chef.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                          <ChefHat className="h-8 w-8" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <h4 className="font-semibold">{chef.full_name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {chef.catering_name} • {chef.specialty}
                          </p>
                          <p className="text-sm">Experience: {chef.experience}</p>
                          <p className="text-sm">Areas: {chef.areas}</p>
                          {chef.certification_pdf_url && (
                            <a
                              href={chef.certification_pdf_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline"
                            >
                              View Certification PDF
                            </a>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            onClick={() => approveChef(chef.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => rejectChef(chef.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}