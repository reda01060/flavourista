'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="bg-card border-t"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="https://i.postimg.cc/05B9tGr1/IMG-20250414-WA0097.jpg"
                alt="Flavourista Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-bold gradient-text">
                Flavourista
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">{t('footer.quickLinks')}</h3>
            <div className="space-y-2">
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.about')}
              </Link>
              <Link href="/cuisines" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.cuisines')}
              </Link>
              <Link href="/chefs" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.chefs')}
              </Link>
              <Link href="/help" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.help')}
              </Link>
            </div>
          </div>

          {/* For Chefs */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">{t('footer.forChefs')}</h3>
            <div className="space-y-2">
              <Link href="/chef/signup" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.joinAsChef')}
              </Link>
              <Link href="/chef/resources" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.resources')}
              </Link>
              <Link href="/chef/support" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.support')}
              </Link>
              <Link href="/chef/guidelines" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t('footer.guidelines')}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">{t('footer.contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@flavourista.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+20 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{t('footer.address')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Flavourista. {t('footer.allRights')}
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.terms')}
              </Link>
              <Link href="/cookies" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.cookies')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}