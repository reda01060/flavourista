'use client';

import { motion } from 'framer-motion';
import { 
  Smartphone, 
  Shield, 
  Clock, 
  MessageCircle, 
  Star, 
  Map,
  Utensils,
  CreditCard
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export function FeaturesSection() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Smartphone,
      title: t('features.mobile.title'),
      description: t('features.mobile.description'),
    },
    {
      icon: Shield,
      title: t('features.security.title'),
      description: t('features.security.description'),
    },
    {
      icon: Clock,
      title: t('features.realtime.title'),
      description: t('features.realtime.description'),
    },
    {
      icon: MessageCircle,
      title: t('features.chat.title'),
      description: t('features.chat.description'),
    },
    {
      icon: Star,
      title: t('features.reviews.title'),
      description: t('features.reviews.description'),
    },
    {
      icon: Map,
      title: t('features.location.title'),
      description: t('features.location.description'),
    },
    {
      icon: Utensils,
      title: t('features.variety.title'),
      description: t('features.variety.description'),
    },
    {
      icon: CreditCard,
      title: t('features.payment.title'),
      description: t('features.payment.description'),
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('features.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg gradient-bg text-white mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}