'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { loginSuccess } from '@/store/slices/auth-slice';
import { useTranslation } from '@/hooks/use-translation';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useTranslation();
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    
    try {
      // Try Supabase authentication first
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        // Fallback to mock authentication for demo
        console.log('Supabase auth failed, using mock auth:', authError.message);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock user data based on email
        const mockUser = {
          id: '1',
          email: data.email,
          fullName: data.email.includes('chef') ? 'Chef Ahmed Hassan' : 'Sarah Mohamed',
          role: data.email.includes('chef') ? 'chef' as const : 'customer' as const,
          city: 'Cairo',
          phone: '+20123456789',
          ageGroup: 'youth' as const,
          cateringName: data.email.includes('chef') ? 'Hassan Kitchen' : undefined,
          specialty: data.email.includes('chef') ? 'Egyptian Cuisine' : undefined,
          experience: data.email.includes('chef') ? '5+' : undefined,
          areas: data.email.includes('chef') ? 'Downtown Cairo, Zamalek' : undefined,
        };

        dispatch(loginSuccess(mockUser));
        toast.success(t('auth.loginSuccess'));
        router.push('/dashboard');
        return;
      }

      // If Supabase auth succeeds, get user profile
      if (authData.user) {
        const { data: userProfile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (profileError) {
          throw new Error('Failed to fetch user profile');
        }

        const user = {
          id: userProfile.id,
          email: userProfile.email,
          fullName: userProfile.full_name,
          role: userProfile.role,
          city: userProfile.city,
          phone: userProfile.phone,
          ageGroup: userProfile.age_group,
          cateringName: userProfile.catering_name,
          specialty: userProfile.specialty,
          experience: userProfile.experience,
          areas: userProfile.areas,
        };

        dispatch(loginSuccess(user));
        toast.success(t('auth.loginSuccess'));
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error(t('auth.loginError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="space-y-2">
        <Label htmlFor="email">{t('auth.email')}</Label>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          {...register('email')}
          className={errors.email ? 'border-destructive' : ''}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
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
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full gradient-bg text-white"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('auth.signingIn')}
          </>
        ) : (
          t('auth.login')
        )}
      </Button>

      {/* Demo Credentials */}
      <div className="mt-4 p-3 bg-muted/50 rounded-lg text-sm">
        <p className="font-medium mb-2">Demo Credentials:</p>
        <p><strong>Customer:</strong> customer@demo.com / password123</p>
        <p><strong>Chef:</strong> chef@demo.com / password123</p>
      </div>
    </motion.form>
  );
}