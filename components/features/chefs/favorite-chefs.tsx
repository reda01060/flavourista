'use client';

import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockChefs } from '@/lib/mock-data';
import { useTranslation } from '@/hooks/use-translation';

export function FavoriteChefs() {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Favorite Chefs
          <Button variant="ghost" size="sm">
            {t('common.viewAll')}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockChefs.slice(0, 4).map((chef, index) => (
          <motion.div
            key={chef.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <Avatar className="h-12 w-12">
              <AvatarImage src={chef.image} alt={chef.name} />
              <AvatarFallback>{chef.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-1">
              <h4 className="font-semibold text-sm">{chef.name}</h4>
              <p className="text-xs text-muted-foreground">{chef.specialty}</p>
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                  <span>{chef.rating}</span>
                </div>
                <span className="text-muted-foreground">({chef.reviews})</span>
              </div>
              <div className="flex items-center text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 mr-1" />
                {chef.areas.join(', ')}
              </div>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}