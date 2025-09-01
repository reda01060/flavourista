'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { DishCard } from '@/components/ui/dish-card';
import { SearchAndFilters } from '@/components/features/search/search-and-filters';
import { RootState } from '@/store/store';
import { setCuisineFilter, applyFilters, setDishes } from '@/store/slices/dish-slice';
import { mockDishes } from '@/lib/mock-data';

interface CuisineContentProps {
  cuisineType: string;
}

export function CuisineContent({ cuisineType }: CuisineContentProps) {
  const dispatch = useDispatch();
  const { filteredDishes, loading } = useSelector((state: RootState) => state.dishes);

  useEffect(() => {
    // Load dishes and apply cuisine filter
    dispatch(setDishes(mockDishes));
    dispatch(setCuisineFilter(cuisineType.charAt(0).toUpperCase() + cuisineType.slice(1)));
    dispatch(applyFilters());
  }, [dispatch, cuisineType]);

  const cuisineNames = {
    egyptian: 'Egyptian Cuisine',
    italian: 'Italian Cuisine',
    oriental: 'Oriental Cuisine',
    asian: 'Asian Cuisine',
    western: 'Western Cuisine',
    seafood: 'Seafood Cuisine',
    healthy: 'Healthy Cuisine',
  };

  const cuisineName = cuisineNames[cuisineType as keyof typeof cuisineNames] || 'Cuisine';

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <h1 className="text-3xl md:text-4xl font-bold">{cuisineName}</h1>
        <p className="text-muted-foreground text-lg">
          Discover authentic flavors and traditional recipes
        </p>
      </motion.div>

      {/* Search and Filters */}
      <SearchAndFilters />

      {/* Dishes Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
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
        ) : filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDishes.map((dish, index) => (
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
              No dishes found for this cuisine. Try adjusting your filters.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}