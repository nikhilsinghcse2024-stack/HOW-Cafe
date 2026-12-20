import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  ArrowUp,
  UtensilsCrossed,
  ShoppingBag,
  Calendar,
  Phone,
  WifiOff,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/hours';
import { useApp } from '../context/AppContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { SteamingCupIcon } from './PlayfulIcons';

export const FloatingControls: React.FC = () => {
  const { toasts, pops, scrollToSection, cartCount } = useApp();
  const isOnline = useOnlineStatus();
  const [showTop, setShowTop] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem('howcafe_intro_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!showIntro) return;
    const t = window.setTimeout(() => {
      setShowIntro(false);
      try {
        window.sessionStorage.setItem('howcafe_intro_seen', '1');
      } catch {
        // ignore
      }
    }, 1050);
    return () => window.clearTimeout(t);
  }, [showIntro]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Brief logo intro animation (once per session, respects reduced motion) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[70] bg-[#14110F] flex flex-col items-center justify-center text-[#F4ECE1]"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <SteamingCupIcon className="w-12 h-12 text-[#F4ECE1] mb-3" />
              <span className="font-display text-4xl font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
              <span className="font-script text-2xl text-[#E3BFAE] mt-1">
                {siteConfig.tagline}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popping "+1" bursts on add to cart */}
      <div className="fixed inset-0 pointer-events-none z-[65]">
        <AnimatePresence>
          {pops.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -42, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              style={{ left: Math.max(20, Math.min(window.innerWidth - 60, p.x - 14)), top: p.y - 16 }}
              className="absolute px-2 py-0.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-bold shadow-md"
            >
              {p.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Toast notifications */}
      <div className="fixed top-[76px] sm:top-24 inset-x-3 sm:left-auto sm:right-4 z-[60] flex flex-col gap-2 pointer-events-none sm:max-w-xs sm:w-full">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`pointer-events-auto px-4 py-2.5 rounded-xl text-xs font-medium shadow-lg border ${
                t.type === 'error'
                  ? 'bg-[#8E2F23] text-[#FAF5EE] border-[#E3BFAE]/30'
                  : t.type === 'info'
                  ? 'bg-[#14110F] text-[#F4ECE1] border-[#B98B3E]/40'
                  : 'bg-[#4F5D3A] text-[#FAF5EE] border-[#B98B3E]/30'
              }`}
            >
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Offline indicator */}
      {!isOnline && (
        <div className="fixed bottom-[68px] md:bottom-5 left-3 sm:left-4 z-50 flex items-center gap-2 rounded-full bg-[#B98B3E] text-[#14110F] px-3 py-1.5 text-[11px] font-semibold shadow-lg">
          <WifiOff className="w-3.5 h-3.5" />
          Offline — showing cached menu
        </div>
      )}

      {/* Floating WhatsApp & Back-to-top buttons */}
      <div className="fixed bottom-[68px] md:bottom-6 right-3 sm:right-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#FAF5EE] dark:bg-[#251F1B] border border-[#B98B3E]/50 text-[#1E1915] dark:text-[#F4ECE1] shadow-md flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#332B25] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={buildWhatsAppUrl(siteConfig.contact.whatsappDefaultMessage)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#2E7D32] hover:bg-[#256628] text-[#FAF5EE] shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
        </a>
      </div>

      {/* Sticky mobile bottom bar (Menu / Order / Reserve / Call) */}
      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF5EE]/95 dark:bg-[#14110F]/95 backdrop-blur-md border-t border-[#B98B3E]/30 pb-safe"
      >
        <div className="grid grid-cols-4 h-[52px]">
          <button
            onClick={() => scrollToSection('menu')}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1915] dark:text-[#F4ECE1] active:bg-[#E9DDCB]/60 cursor-pointer"
          >
            <UtensilsCrossed className="w-4 h-4 text-[#C4623B]" />
            <span>Menu</span>
          </button>
          <button
            onClick={() => scrollToSection('order')}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1915] dark:text-[#F4ECE1] active:bg-[#E9DDCB]/60 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#C4623B]" />
            <span>Order{cartCount > 0 ? ` (${cartCount})` : ''}</span>
          </button>
          <button
            onClick={() => scrollToSection('reserve')}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1915] dark:text-[#F4ECE1] active:bg-[#E9DDCB]/60 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#C4623B]" />
            <span>Reserve</span>
          </button>
          <a
            href={siteConfig.contact.phoneHref}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1915] dark:text-[#F4ECE1] active:bg-[#E9DDCB]/60"
          >
            <Phone className="w-4 h-4 text-[#C4623B]" />
            <span>Call</span>
          </a>
        </div>
      </nav>
    </>
  );
};
