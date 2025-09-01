'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { CustomerDashboard } from '@/components/dashboard/customer-dashboard';
import { ChefDashboard } from '@/components/dashboard/chef-dashboard';
import { ChatBot } from '@/components/features/chatbot/chat-bot';
import { RootState } from '@/store/store';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Header />
      <main className="pt-20">
        {user.role === 'customer' ? (
          <CustomerDashboard />
        ) : user.role === 'chef' ? (
          <ChefDashboard />
        ) : null}
      </main>
      <ChatBot />
    </motion.div>
  );
}