'use client';

import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { 
  Search, 
  Heart, 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  Sun,
  Moon,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { RootState } from '@/store/store';
import { logout } from '@/store/slices/auth-slice';
import { toggleLanguage } from '@/store/slices/language-slice';
import { useTranslation } from '@/hooks/use-translation';

export function Header() {
  const dispatch = useDispatch();
  const { theme, setTheme } = useTheme();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { items: cartItems } = useSelector((state: RootState) => state.cart);
  const { currentLanguage } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLanguageToggle = () => {
    dispatch(toggleLanguage());
  };

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const favoriteCount = user?.favorites?.length || 0;
  const cartCount = cartItems.length;

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Updated to use flavourista.png */}
          <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center">
            <Image
              src="/flavourista.png"
              alt="Flavourista Logo"
              width={120}
              height={60}
              className="h-12 w-auto"
            />
          </Link>

          {/* Search Bar - Authenticated Users */}
          {isAuthenticated && (
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder={t('search.placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 rounded-full border-muted bg-background/50"
                />
              </div>
            </div>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleThemeToggle}
              className="rounded-full"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLanguageToggle}
              className="rounded-full"
            >
              <Globe className="h-4 w-4 mr-1" />
              {currentLanguage.toUpperCase()}
            </Button>

            {/* Authenticated User Actions */}
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="icon" className="rounded-full relative" asChild>
                  <Link href="/favorites">
                    <Heart className="h-5 w-5" />
                    {favoriteCount > 0 && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center">
                        {favoriteCount}
                      </Badge>
                    )}
                  </Link>
                </Button>
                
                <Button variant="ghost" size="icon" className="rounded-full relative" asChild>
                  <Link href="/cart">
                    <ShoppingCart className="h-5 w-5" />
                    {cartCount > 0 && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center">
                        {cartCount}
                      </Badge>
                    )}
                  </Link>
                </Button>
                
                <Button variant="ghost" size="icon" className="rounded-full" asChild>
                  <Link href="/profile">
                    <User className="h-5 w-5" />
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleLogout}
                  className="rounded-full"
                >
                  {t('auth.logout')}
                </Button>
              </>
            ) : (
              /* Guest User Actions */
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" asChild className="rounded-full">
                  <Link href="/auth/login">{t('auth.login')}</Link>
                </Button>
                <Button size="sm" asChild className="rounded-full gradient-bg text-white">
                  <Link href="/auth/signup">{t('auth.signup')}</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-6">
                {/* Mobile Search */}
                {isAuthenticated && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      type="search"
                      placeholder={t('search.placeholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                )}

                {/* Mobile Actions */}
                <div className="flex flex-col space-y-3">
                  <Button
                    variant="ghost"
                    onClick={handleThemeToggle}
                    className="justify-start"
                  >
                    {theme === 'dark' ? <Sun className="h-5 w-5 mr-2" /> : <Moon className="h-5 w-5 mr-2" />}
                    {theme === 'dark' ? t('theme.light') : t('theme.dark')}
                  </Button>
                  
                  <Button
                    variant="ghost"
                    onClick={handleLanguageToggle}
                    className="justify-start"
                  >
                    <Globe className="h-5 w-5 mr-2" />
                    {currentLanguage === 'en' ? 'العربية' : 'English'}
                  </Button>
                  
                  {isAuthenticated ? (
                    <>
                      <Button variant="ghost" className="justify-start" asChild>
                        <Link href="/favorites">
                          <Heart className="h-5 w-5 mr-2" />
                          {t('navigation.favorites')} ({favoriteCount})
                        </Link>
                      </Button>
                      <Button variant="ghost" className="justify-start" asChild>
                        <Link href="/cart">
                          <ShoppingCart className="h-5 w-5 mr-2" />
                          {t('navigation.cart')} ({cartCount})
                        </Link>
                      </Button>
                      <Button variant="ghost" className="justify-start" asChild>
                        <Link href="/profile">
                          <User className="h-5 w-5 mr-2" />
                          {t('navigation.profile')}
                        </Link>
                      </Button>
                      <Button variant="outline" onClick={handleLogout}>
                        {t('auth.logout')}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="ghost" asChild className="justify-start">
                        <Link href="/auth/login">{t('auth.login')}</Link>
                      </Button>
                      <Button asChild className="gradient-bg text-white">
                        <Link href="/auth/signup">{t('auth.signup')}</Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}