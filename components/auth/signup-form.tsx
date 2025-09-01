'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2, ChefHat, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { loginSuccess } from '@/store/slices/auth-slice';
import { useTranslation } from '@/hooks/use-translation';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';

const baseSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
});

const customerSchema = baseSchema.extend({
  role: z.literal('customer'),
  city: z.string().min(2, 'Please enter your city'),
  birthdate: z.string().min(1, 'Please enter your birthdate'),
  ageGroup: z.enum(['childhood', 'teenagers', 'youth', 'middle_age', 'senior']),
});

const chefSchema = baseSchema.extend({
  role: z.literal('chef'),
  cateringName: z.string().min(2, 'Please enter your catering name'),
  specialty: z.string().min(2, 'Please enter your specialty'),
  experience: z.enum(['<1', '1-5', '5+']),
  areas: z.string().min(2, 'Please enter the areas you serve'),
  certifications: z.string().optional(),
  socialMedia: z.string().url().optional().or(z.literal('')),
});

type CustomerFormData = z.infer<typeof customerSchema>;
type ChefFormData = z.infer<typeof chefSchema>;
type SignupFormData = CustomerFormData | ChefFormData;

export function SignupForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useTranslation();
  
  const [selectedRole, setSelectedRole] = useState<'customer' | 'chef' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const schema = selectedRole === 'customer' ? customerSchema : chefSchema;
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const watchedRole = watch('role');

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    
    try {
      // Try Supabase signup first
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        // Fallback to mock signup for demo
        console.log('Supabase signup failed, using mock signup:', authError.message);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock user data
        const mockUser = {
          id: Date.now().toString(),
          email: data.email,
          fullName: data.fullName,
          role: data.role,
          phone: data.phone,
          ...(data.role === 'customer' ? {
            city: (data as CustomerFormData).city,
            ageGroup: (data as CustomerFormData).ageGroup,
          } : {
            cateringName: (data as ChefFormData).cateringName,
            specialty: (data as ChefFormData).specialty,
            experience: (data as ChefFormData).experience,
            areas: (data as ChefFormData).areas,
          }),
        };

        dispatch(loginSuccess(mockUser));
        toast.success(t('auth.signupSuccess'));
        router.push('/dashboard');
        return;
      }

      // If Supabase signup succeeds, create user profile
      if (authData.user) {
        const userProfile = {
          id: authData.user.id,
          email: data.email,
          full_name: data.fullName,
          role: data.role,
          phone: data.phone,
          ...(data.role === 'customer' ? {
            city: (data as CustomerFormData).city,
            age_group: (data as CustomerFormData).ageGroup,
          } : {
            catering_name: (data as ChefFormData).cateringName,
            specialty: (data as ChefFormData).specialty,
            experience: (data as ChefFormData).experience,
            areas: (data as ChefFormData).areas,
            certifications: (data as ChefFormData).certifications,
            social_media: (data as ChefFormData).socialMedia,
          }),
        };

        const { error: profileError } = await supabase
          .from('users')
          .insert([userProfile]);

        if (profileError) {
          throw new Error('Failed to create user profile');
        }

        const user = {
          id: authData.user.id,
          email: data.email,
          fullName: data.fullName,
          role: data.role,
          phone: data.phone,
          ...(data.role === 'customer' ? {
            city: (data as CustomerFormData).city,
            ageGroup: (data as CustomerFormData).ageGroup,
          } : {
            cateringName: (data as ChefFormData).cateringName,
            specialty: (data as ChefFormData).specialty,
            experience: (data as ChefFormData).experience,
            areas: (data as ChefFormData).areas,
          }),
        };

        dispatch(loginSuccess(user));
        toast.success(t('auth.signupSuccess'));
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Signup error:', error);
      toast.error(t('auth.signupError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = (role: 'customer' | 'chef') => {
    setSelectedRole(role);
    setValue('role', role);
    reset();
    setValue('role', role);
  };

  if (!selectedRole) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold mb-2">{t('auth.chooseRole')}</h3>
          <p className="text-muted-foreground">{t('auth.roleDescription')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => handleRoleSelect('customer')}
            className="h-32 flex flex-col items-center justify-center space-y-3 hover:bg-primary/5 transition-colors"
          >
            <User className="h-12 w-12 text-primary" />
            <div className="text-center">
              <div className="font-semibold">{t('auth.customer')}</div>
              <div className="text-sm text-muted-foreground">{t('auth.customerDesc')}</div>
            </div>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleRoleSelect('chef')}
            className="h-32 flex flex-col items-center justify-center space-y-3 hover:bg-primary/5 transition-colors"
          >
            <ChefHat className="h-12 w-12 text-primary" />
            <div className="text-center">
              <div className="font-semibold">{t('auth.chef')}</div>
              <div className="text-sm text-muted-foreground">{t('auth.chefDesc')}</div>
            </div>
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">
          {selectedRole === 'customer' ? t('auth.customerSignup') : t('auth.chefSignup')}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedRole(null)}
        >
          {t('common.back')}
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Common Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">{t('auth.fullName')}</Label>
            <Input
              id="fullName"
              placeholder="John Doe"
              {...register('fullName')}
              className={errors.fullName ? 'border-destructive' : ''}
            />
            {errors.fullName?.message && (
              <p className="text-sm text-destructive">{errors.fullName.message as string}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t('auth.email')}</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register('email')}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email?.message && (
              <p className="text-sm text-destructive">{errors.email.message as string}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone">{t('auth.phone')}</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+20 123 456 7890"
              {...register('phone')}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone?.message && (
              <p className="text-sm text-destructive">{errors.phone.message as string}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t('auth.password')}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('password')}
                className={errors.password ? 'border-destructive pr-10' : 'pr-10'}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.password?.message && (
              <p className="text-sm text-destructive">{errors.password.message as string}</p>
            )}
          </div>
        </div>

        {/* Role-specific Fields */}
        <AnimatePresence mode="wait">
          {selectedRole === 'customer' && (
            <motion.div
              key="customer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">{t('auth.city')}</Label>
                  <Input
                    id="city"
                    placeholder="Cairo"
                    {...register('city')}
                    className={errors.city ? 'border-destructive' : ''}
                  />
                  {errors.city?.message && (
                    <p className="text-sm text-destructive">{errors.city.message as string}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthdate">{t('auth.birthdate')}</Label>
                  <Input
                    id="birthdate"
                    type="date"
                    {...register('birthdate')}
                    className={errors.birthdate ? 'border-destructive' : ''}
                  />
                  {errors.birthdate?.message && (
                    <p className="text-sm text-destructive">{errors.birthdate.message as string}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ageGroup">{t('auth.ageGroup')}</Label>
                <Select onValueChange={(value) => setValue('ageGroup', value as any)}>
                  <SelectTrigger className={errors.ageGroup ? 'border-destructive' : ''}>
                    <SelectValue placeholder={t('auth.selectAgeGroup')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="childhood">{t('auth.ageGroups.childhood')}</SelectItem>
                    <SelectItem value="teenagers">{t('auth.ageGroups.teenagers')}</SelectItem>
                    <SelectItem value="youth">{t('auth.ageGroups.youth')}</SelectItem>
                    <SelectItem value="middle_age">{t('auth.ageGroups.middleAge')}</SelectItem>
                    <SelectItem value="senior">{t('auth.ageGroups.senior')}</SelectItem>
                  </SelectContent>
                </Select>
                {errors.ageGroup?.message && (
                  <p className="text-sm text-destructive">{errors.ageGroup.message as string}</p>
                )}
              </div>
            </motion.div>
          )}

          {selectedRole === 'chef' && (
            <motion.div
              key="chef"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cateringName">{t('auth.cateringName')}</Label>
                  <Input
                    id="cateringName"
                    placeholder="Hassan Kitchen"
                    {...register('cateringName')}
                    className={errors.cateringName ? 'border-destructive' : ''}
                  />
                  {errors.cateringName?.message && (
                    <p className="text-sm text-destructive">{errors.cateringName.message as string}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialty">{t('auth.specialty')}</Label>
                  <Input
                    id="specialty"
                    placeholder="Egyptian Cuisine"
                    {...register('specialty')}
                    className={errors.specialty ? 'border-destructive' : ''}
                  />
                  {errors.specialty?.message && (
                    <p className="text-sm text-destructive">{errors.specialty.message as string}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="experience">{t('auth.experience')}</Label>
                  <Select onValueChange={(value) => setValue('experience', value as any)}>
                    <SelectTrigger className={errors.experience ? 'border-destructive' : ''}>
                      <SelectValue placeholder={t('auth.selectExperience')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="<1">{t('auth.experienceLevels.lessThan1')}</SelectItem>
                      <SelectItem value="1-5">{t('auth.experienceLevels.oneToFive')}</SelectItem>
                      <SelectItem value="5+">{t('auth.experienceLevels.moreThan5')}</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.experience?.message && (
                    <p className="text-sm text-destructive">{errors.experience.message as string}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="areas">{t('auth.areas')}</Label>
                  <Input
                    id="areas"
                    placeholder="Downtown, Zamalek"
                    {...register('areas')}
                    className={errors.areas ? 'border-destructive' : ''}
                  />
                  {errors.areas?.message && (
                    <p className="text-sm text-destructive">{errors.areas.message as string}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="certifications">{t('auth.certifications')}</Label>
                <Textarea
                  id="certifications"
                  placeholder={t('auth.certificationsPlaceholder')}
                  {...register('certifications')}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="socialMedia">{t('auth.socialMedia')}</Label>
                <Input
                  id="socialMedia"
                  type="url"
                  placeholder="https://instagram.com/yourkitchen"
                  {...register('socialMedia')}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          type="submit"
          className="w-full gradient-bg text-white"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t('auth.creatingAccount')}
            </>
          ) : (
            t('auth.createAccount')
          )}
        </Button>
      </form>
    </motion.div>
  );
}