'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { RootState } from '@/store/store';
import { addToFavorites, removeFromFavorites } from '@/store/slices/auth-slice';
import { addToCart } from '@/store/slices/cart-slice';
import { Dish } from '@/store/slices/dish-slice';
import { useTranslation } from '@/hooks/use-translation';
import { toast } from 'sonner';

interface DishCardProps {
  dish: Dish;
}

export function DishCard({ dish }: DishCardProps) {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { currentLanguage } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();
  
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const isFavorite = user?.favorites?.includes(dish.id) || false;
  const dishName = currentLanguage === 'ar' ? dish.nameAr : dish.name;
  const dishDescription = currentLanguage === 'ar' ? dish.descriptionAr : dish.description;

  const handleToggleFavorite = () => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    if (isFavorite) {
      dispatch(removeFromFavorites(dish.id));
      toast.success('Removed from favorites');
    } else {
      dispatch(addToFavorites(dish.id));
      toast.success('Added to favorites');
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    setIsAddingToCart(true);
    
    try {
      dispatch(addToCart({
        dishId: dish.id,
        dishName: dishName,
        dishImage: dish.image,
        price: dish.price,
        chefName: dish.chefName,
      }));
      
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="dish-card group">
        <div className="relative">
          <img
            src={dish.image}
            alt={dishName}
            className="w-full aspect-[4/3] object-cover"
          />
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggleFavorite}
            className={`absolute top-2 right-2 rounded-full ${
              isFavorite 
                ? 'text-red-500 bg-white/90 hover:bg-white' 
                : 'text-gray-600 bg-white/90 hover:bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </Button>

          {/* Status Badge */}
          {!dish.available && (
            <Badge variant="destructive" className="absolute top-2 left-2">
              Unavailable
            </Badge>
          )}
        </div>

        <CardContent className="p-4 space-y-3">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg line-clamp-1">{dishName}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {dishDescription}
            </p>
            <p className="text-sm text-muted-foreground">by {dish.chefName}</p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{dish.rating}</span>
              <span className="text-muted-foreground">({dish.reviews})</span>
            </div>
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{dish.preparationTime} min</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">{dish.price} EGP</p>
              <div className="flex flex-wrap gap-1">
                {dish.isVegetarian && (
                  <Badge variant="secondary" className="text-xs">Vegetarian</Badge>
                )}
                {dish.isVegan && (
                  <Badge variant="secondary" className="text-xs">Vegan</Badge>
                )}
                {dish.isGlutenFree && (
                  <Badge variant="secondary" className="text-xs">Gluten Free</Badge>
                )}
              </div>
            </div>
            
            <Button
              onClick={handleAddToCart}
              disabled={!dish.available || isAddingToCart}
              className="gradient-bg text-white"
              size="sm"
            >
              {isAddingToCart ? (
                <div className="loading-spinner" />
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Add
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}