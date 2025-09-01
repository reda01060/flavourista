'use client';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { DishCard } from '@/components/ui/dish-card';
import { ChefCard } from '@/components/ui/chef-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RootState } from '@/store/store';
import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/use-translation';

export default function FavoritesPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();
  
  const [favoriteDishes, setFavoriteDishes] = useState<any[]>([]);
  const [favoriteChefs, setFavoriteChefs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    
    loadFavorites();
  }, [isAuthenticated, user, router]);

  const loadFavorites = async () => {
    if (!user?.favorites && !user?.favoriteChefs) {
      setLoading(false);
      return;
    }

    try {
      const promises = [];

      // Load favorite dishes
      if (user.favorites && user.favorites.length > 0) {
        promises.push(
          supabase
            .from('dishes')
            .select('*')
            .in('id', user.favorites)
        );
      }

      // Load favorite chefs
      if (user.favoriteChefs && user.favoriteChefs.length > 0) {
        promises.push(
          supabase
            .from('users')
            .select('*')
            .eq('role', 'chef')
            .in('id', user.favoriteChefs)
        );
      }

      const results = await Promise.all(promises);
      
      if (user.favorites && user.favorites.length > 0) {
        setFavoriteDishes(results[0]?.data || []);
      }
      
      if (user.favoriteChefs && user.favoriteChefs.length > 0) {
        const chefIndex = user.favorites && user.favorites.length > 0 ? 1 : 0;
        setFavoriteChefs(results[chefIndex]?.data || []);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-3xl md:text-4xl font-bold">
              {t('navigation.favorites')}
            </h1>

            <Tabs defaultValue="dishes" className="w-full">
              <TabsList>
                <TabsTrigger value="dishes">
                  Favorite Dishes ({favoriteDishes.length})
                </TabsTrigger>
                <TabsTrigger value="chefs">
                  Favorite Chefs ({favoriteChefs.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="dishes" className="space-y-6">
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="dish-card">
                        <div className="aspect-[4/3] bg-muted animate-pulse rounded-t-xl" />
                        <div className="p-4 space-y-3">
                          <div className="h-4 bg-muted animate-pulse rounded" />
                          <div className="h-3 bg-muted animate-pulse rounded w-3/4" />
                          <div className="h-8 bg-muted animate-pulse rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : favoriteDishes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {favoriteDishes.map((dish, index) => (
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
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">
                      No favorite dishes yet. Start exploring and add some dishes to your favorites!
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="chefs" className="space-y-6">
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-card border rounded-xl p-6">
                        <div className="w-20 h-20 bg-muted animate-pulse rounded-full mx-auto mb-4" />
                        <div className="space-y-2">
                          <div className="h-4 bg-muted animate-pulse rounded" />
                          <div className="h-3 bg-muted animate-pulse rounded w-3/4 mx-auto" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : favoriteChefs.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favoriteChefs.map((chef, index) => (
                      <motion.div
                        key={chef.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        <ChefCard chef={chef} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">
                      No favorite chefs yet. Discover amazing chefs and add them to your favorites!
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}