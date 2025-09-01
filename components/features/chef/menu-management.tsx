'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddDishForm } from './add-dish-form';
import { DishStatusManager } from './dish-status-manager';

export function MenuManagement() {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Menu Management
          {!showAddForm && (
            <Button 
              onClick={() => setShowAddForm(true)}
              className="gradient-bg text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Dish
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showAddForm ? (
          <AddDishForm
            onSuccess={() => setShowAddForm(false)}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <Tabs defaultValue="orders" className="w-full">
            <TabsList>
              <TabsTrigger value="orders">Order Management</TabsTrigger>
              <TabsTrigger value="dishes">My Dishes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="orders">
              <DishStatusManager />
            </TabsContent>
            
            <TabsContent value="dishes">
              <div className="text-center py-8 text-muted-foreground">
                Dish management coming soon...
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}