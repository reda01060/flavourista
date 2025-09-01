'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RootState } from '@/store/store';
import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/use-translation';
import { toast } from 'sonner';

const dishSchema = z.object({
  name: z.string().min(2, 'Dish name must be at least 2 characters'),
  nameAr: z.string().min(2, 'Arabic name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  descriptionAr: z.string().min(10, 'Arabic description must be at least 10 characters'),
  price: z.number().min(1, 'Price must be greater than 0'),
  category: z.string().min(1, 'Please select a category'),
  cuisine: z.string().min(1, 'Please select a cuisine'),
  preparationTime: z.number().min(1, 'Preparation time must be at least 1 minute'),
  ingredients: z.string().min(1, 'Please list ingredients'),
  allergens: z.string().optional(),
});

type DishFormData = z.infer<typeof dishSchema>;

interface AddDishFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function AddDishForm({ onSuccess, onCancel }: AddDishFormProps) {
  const { user } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();
  
  const [isLoading, setIsLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [selectedAgeGroups, setSelectedAgeGroups] = useState<string[]>([]);
  const [isVegetarian, setIsVegetarian] = useState(false);
  const [isVegan, setIsVegan] = useState(false);
  const [isGlutenFree, setIsGlutenFree] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DishFormData>({
    resolver: zodResolver(dishSchema),
  });

  const categories = [
    'Main Dishes',
    'Appetizers',
    'Soups',
    'Desserts',
    'Drinks',
  ];

  const cuisines = [
    'Egyptian',
    'Italian',
    'Oriental',
    'Asian',
    'Western',
    'Seafood',
    'Healthy',
  ];

  const ageGroups = [
    { id: 'childhood', label: 'Childhood (0-12)' },
    { id: 'teenagers', label: 'Teenagers (13-19)' },
    { id: 'youth', label: 'Youth (20-35)' },
    { id: 'middle_age', label: 'Middle Age (36-59)' },
    { id: 'senior', label: 'Senior (60+)' },
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAgeGroupToggle = (ageGroupId: string) => {
    setSelectedAgeGroups(prev => 
      prev.includes(ageGroupId)
        ? prev.filter(id => id !== ageGroupId)
        : [...prev, ageGroupId]
    );
  };

  const onSubmit = async (data: DishFormData) => {
    if (!user || user.role !== 'chef') {
      toast.error('Only chefs can add dishes');
      return;
    }

    if (!imageFile) {
      toast.error('Please upload a dish image');
      return;
    }

    if (selectedAgeGroups.length === 0) {
      toast.error('Please select at least one age group');
      return;
    }

    setIsLoading(true);

    try {
      // Upload image
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('dish-images')
        .upload(fileName, imageFile);

      if (uploadError) throw uploadError;

      const { data: imageData } = supabase.storage
        .from('dish-images')
        .getPublicUrl(fileName);

      // Create dish record
      const dishData = {
        name: data.name,
        name_ar: data.nameAr,
        description: data.description,
        description_ar: data.descriptionAr,
        price: data.price,
        image_url: imageData.publicUrl,
        category: data.category,
        cuisine: data.cuisine,
        age_groups: selectedAgeGroups,
        chef_id: user.id,
        chef_name: user.fullName,
        preparation_time: data.preparationTime,
        ingredients: data.ingredients.split(',').map(i => i.trim()),
        allergens: data.allergens ? data.allergens.split(',').map(a => a.trim()) : [],
        is_vegetarian: isVegetarian,
        is_vegan: isVegan,
        is_gluten_free: isGlutenFree,
        status: 'pending', // Requires admin approval
        available: true,
        rating: 0,
        reviews_count: 0,
      };

      const { error: insertError } = await supabase
        .from('dishes')
        .insert([dishData]);

      if (insertError) throw insertError;

      toast.success('Dish added successfully! It will be reviewed by admin.');
      onSuccess?.();
    } catch (error) {
      console.error('Error adding dish:', error);
      toast.error('Failed to add dish');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Add New Dish</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Dish Image</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview('');
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <Label htmlFor="image" className="cursor-pointer">
                      <span className="text-primary hover:underline">
                        Click to upload image
                      </span>
                      <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </Label>
                  </div>
                )}
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Dish Name (English)</Label>
                <Input
                  id="name"
                  {...register('name')}
                  className={errors.name ? 'border-destructive' : ''}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="nameAr">Dish Name (Arabic)</Label>
                <Input
                  id="nameAr"
                  {...register('nameAr')}
                  className={errors.nameAr ? 'border-destructive' : ''}
                />
                {errors.nameAr && (
                  <p className="text-sm text-destructive">{errors.nameAr.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description (English)</Label>
                <Textarea
                  id="description"
                  rows={3}
                  {...register('description')}
                  className={errors.description ? 'border-destructive' : ''}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">{errors.description.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="descriptionAr">Description (Arabic)</Label>
                <Textarea
                  id="descriptionAr"
                  rows={3}
                  {...register('descriptionAr')}
                  className={errors.descriptionAr ? 'border-destructive' : ''}
                />
                {errors.descriptionAr && (
                  <p className="text-sm text-destructive">{errors.descriptionAr.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price (EGP)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  {...register('price', { valueAsNumber: true })}
                  className={errors.price ? 'border-destructive' : ''}
                />
                {errors.price && (
                  <p className="text-sm text-destructive">{errors.price.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select onValueChange={(value) => setValue('category', value)}>
                  <SelectTrigger className={errors.category ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-sm text-destructive">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cuisine">Cuisine</Label>
                <Select onValueChange={(value) => setValue('cuisine', value)}>
                  <SelectTrigger className={errors.cuisine ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select cuisine" />
                  </SelectTrigger>
                  <SelectContent>
                    {cuisines.map((cuisine) => (
                      <SelectItem key={cuisine} value={cuisine}>
                        {cuisine}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.cuisine && (
                  <p className="text-sm text-destructive">{errors.cuisine.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="preparationTime">Preparation Time (minutes)</Label>
              <Input
                id="preparationTime"
                type="number"
                {...register('preparationTime', { valueAsNumber: true })}
                className={errors.preparationTime ? 'border-destructive' : ''}
              />
              {errors.preparationTime && (
                <p className="text-sm text-destructive">{errors.preparationTime.message}</p>
              )}
            </div>

            {/* Age Groups */}
            <div className="space-y-2">
              <Label>Suitable Age Groups</Label>
              <div className="flex flex-wrap gap-2">
                {ageGroups.map((ageGroup) => (
                  <Badge
                    key={ageGroup.id}
                    variant={selectedAgeGroups.includes(ageGroup.id) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => handleAgeGroupToggle(ageGroup.id)}
                  >
                    {ageGroup.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ingredients">Ingredients (comma separated)</Label>
                <Textarea
                  id="ingredients"
                  rows={3}
                  placeholder="Chicken, Rice, Spices, Onions..."
                  {...register('ingredients')}
                  className={errors.ingredients ? 'border-destructive' : ''}
                />
                {errors.ingredients && (
                  <p className="text-sm text-destructive">{errors.ingredients.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergens">Allergens (comma separated, optional)</Label>
                <Textarea
                  id="allergens"
                  rows={3}
                  placeholder="Gluten, Dairy, Nuts..."
                  {...register('allergens')}
                />
              </div>
            </div>

            {/* Dietary Options */}
            <div className="space-y-3">
              <Label>Dietary Options</Label>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="vegetarian"
                    checked={isVegetarian}
                    onCheckedChange={(checked) => setIsVegetarian(checked === true)}
                  />
                  <Label htmlFor="vegetarian">Vegetarian</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="vegan"
                    checked={isVegan}
                    onCheckedChange={(checked) => setIsVegetarian(checked === true)}
                  />
                  <Label htmlFor="vegan">Vegan</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="glutenFree"
                    checked={isGlutenFree}
                    onCheckedChange={(checked) => setIsVegetarian(checked === true)}
                  />
                  <Label htmlFor="glutenFree">Gluten Free</Label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="gradient-bg text-white flex-1"
              >
                {isLoading ? 'Adding Dish...' : 'Add Dish'}
              </Button>
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  className="flex-1"
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}