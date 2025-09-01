'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { Footer } from '@/components/layout/footer';
import { ChatBot } from '@/components/features/chatbot/chat-bot';
import { RootState } from '@/store/store';

export default function HomePage() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  if (isAuthenticated) {
    return null; // Will redirect in auth middleware
  }

  return (
    <motion.div 
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
      </main>
      <Footer />
      <ChatBot />
    </motion.div>
  );
}