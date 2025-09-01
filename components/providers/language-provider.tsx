'use client';

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLanguage } from '@/store/slices/language-slice';
import { RootState } from '@/store/store';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { currentLanguage, isRTL } = useSelector((state: RootState) => state.language);
  const initialized = useRef(false);

  useEffect(() => {
    // Only run once on mount to prevent infinite loops
    if (!initialized.current) {
      const savedLang = localStorage.getItem('flavourista-lang') as 'en' | 'ar';
      if (savedLang && savedLang !== currentLanguage) {
        dispatch(setLanguage(savedLang));
      }
      initialized.current = true;
    }
  }, []); // Remove currentLanguage from dependencies

  useEffect(() => {
    // Update document attributes when language changes
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    
    // Save language preference
    localStorage.setItem('flavourista-lang', currentLanguage);
  }, [currentLanguage, isRTL]);

  return <>{children}</>;
}