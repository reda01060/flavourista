'use client';

import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart, Star, MapPin, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RootState } from '@/store/store';
import { addToFavoriteChefs, removeFromFavoriteChefs } from '@/store/slices/auth-slice';
import { toast } from 'sonner';

interface Chef {
  id: string;
  full_name: string;
  catering_name?: string;
  specialty?: string;
  areas?: string;
  avatar_url?: string;
  rating?: number;
  reviews_count?: number;
}

interface ChefCardProps {
  chef: Chef;
}

export function ChefCard({ chef }: ChefCardProps) {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  
  const isFavorite = user?.favoriteChefs?.includes(chef.id) || false;

  const handleToggleFavorite = () => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    if (isFavorite) {
      dispatch(removeFromFavoriteChefs(chef.id));
      toast.success('Removed from favorite chefs');
    } else {
      dispatch(addToFavoriteChefs(chef.id));
      toast.success('Added to favorite chefs');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={chef.avatar_url} />
                <AvatarFallback>
                  <ChefHat className="h-6 w-6" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{chef.full_name}</h3>
                {chef.catering_name && (
                  <p className="text-sm text-primary font-medium">{chef.catering_name}</p>
                )}
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleFavorite}
              className={`rounded-full ${
                isFavorite 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
          </div>

          <div className="space-y-3">
            {chef.specialty && (
              <div>
                <Badge variant="secondary">{chef.specialty}</Badge>
              </div>
            )}

            {(chef.rating || chef.reviews_count) && (
              <div className="flex items-center space-x-2 text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{chef.rating || 4.5}</span>
                </div>
                <span className="text-muted-foreground">
                  ({chef.reviews_count || 0} reviews)
                </span>
              </div>
            )}

            {chef.areas && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{chef.areas}</span>
              </div>
            )}

            <Button className="w-full gradient-bg text-white" size="sm">
              View Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}