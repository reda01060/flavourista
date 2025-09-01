'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { RootState } from '@/store/store';
import { 
  setSearchQuery, 
  setCuisineFilter, 
  setCategoryFilter, 
  setPriceRange,
  applyFilters 
} from '@/store/slices/dish-slice';
import { useTranslation } from '@/hooks/use-translation';

export function SearchAndFilters() {
  const dispatch = useDispatch();
  const { 
    searchQuery, 
    selectedCuisine, 
    selectedCategory, 
    priceRange 
  } = useSelector((state: RootState) => state.dishes);
  const { t } = useTranslation();
  
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const cuisines = [
    'Egyptian', 'Italian', 'Oriental', 'Asian', 'Western', 'Seafood', 'Healthy'
  ];

  const categories = [
    'Main Dishes', 'Appetizers', 'Soups', 'Desserts', 'Drinks'
  ];

  const handleSearch = () => {
    dispatch(setSearchQuery(localSearchQuery));
    dispatch(applyFilters());
  };

  const handleCuisineChange = (cuisine: string) => {
    dispatch(setCuisineFilter(cuisine === 'all' ? null : cuisine));
    dispatch(applyFilters());
  };

  const handleCategoryChange = (category: string) => {
    dispatch(setCategoryFilter(category === 'all' ? null : category));
    dispatch(applyFilters());
  };

  const handlePriceRangeChange = (range: number[]) => {
    dispatch(setPriceRange([range[0], range[1]]));
    dispatch(applyFilters());
  };

  const clearFilters = () => {
    dispatch(setCuisineFilter(null));
    dispatch(setCategoryFilter(null));
    dispatch(setPriceRange([0, 1000]));
    dispatch(setSearchQuery(''));
    setLocalSearchQuery('');
    dispatch(applyFilters());
  };

  const activeFiltersCount = [
    selectedCuisine,
    selectedCategory,
    priceRange[0] > 0 || priceRange[1] < 1000,
    searchQuery
  ].filter(Boolean).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-4"
    >
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="search"
            placeholder={t('search.placeholder')}
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch} className="gradient-bg text-white">
          <Search className="h-4 w-4" />
        </Button>
        
        {/* Mobile Filters */}
        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="relative">
              <Filter className="h-4 w-4 mr-2" />
              {t('search.filters')}
              {activeFiltersCount > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 text-xs p-0 flex items-center justify-center">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <SheetHeader>
              <SheetTitle className="flex items-center justify-between">
                {t('search.filters')}
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                )}
              </SheetTitle>
            </SheetHeader>
            
            <div className="space-y-6 mt-6">
              {/* Cuisine Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('search.cuisine')}</label>
                <Select value={selectedCuisine || 'all'} onValueChange={handleCuisineChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Cuisines" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cuisines</SelectItem>
                    {cuisines.map((cuisine) => (
                      <SelectItem key={cuisine} value={cuisine}>
                        {cuisine}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('search.category')}</label>
                <Select value={selectedCategory || 'all'} onValueChange={handleCategoryChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <label className="text-sm font-medium">{t('search.priceRange')}</label>
                <div className="px-2">
                  <Slider
                    value={priceRange}
                    onValueChange={handlePriceRangeChange}
                    max={1000}
                    min={0}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{priceRange[0]} EGP</span>
                    <span>{priceRange[1]} EGP</span>
                  </div>
                </div>
              </div>

              {/* Dietary Preferences */}
              <div className="space-y-3">
                <label className="text-sm font-medium">{t('search.dietary')}</label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="vegetarian" />
                    <label htmlFor="vegetarian" className="text-sm">
                      {t('search.vegetarian')}
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="vegan" />
                    <label htmlFor="vegan" className="text-sm">
                      {t('search.vegan')}
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="gluten-free" />
                    <label htmlFor="gluten-free" className="text-sm">
                      {t('search.glutenFree')}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap gap-2"
        >
          {selectedCuisine && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedCuisine}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => handleCuisineChange('all')}
              />
            </Badge>
          )}
          {selectedCategory && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedCategory}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => handleCategoryChange('all')}
              />
            </Badge>
          )}
          {(priceRange[0] > 0 || priceRange[1] < 1000) && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {priceRange[0]}-{priceRange[1]} EGP
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => handlePriceRangeChange([0, 1000])}
              />
            </Badge>
          )}
          {searchQuery && (
            <Badge variant="secondary" className="flex items-center gap-1">
              "{searchQuery}"
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => {
                  dispatch(setSearchQuery(''));
                  setLocalSearchQuery('');
                  dispatch(applyFilters());
                }}
              />
            </Badge>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}