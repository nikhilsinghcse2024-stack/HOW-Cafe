import React, { useEffect, useState } from 'react';
import {
  Search,
  ShoppingBag,
  Sun,
  Moon,
  Menu as MenuIcon,
  X,
  Download,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const Navbar: React.FC = () => {
  const {
    scrollToSection,
    navigate,
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    openStatus,
  } = useApp();

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, (y / docH) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnouncementIdx((i) => (i + 1) % siteConfig.announcements.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const navLinks = [
    { id: 'home', label: language === 'hi' ? 'होम' : 'Home' },
    { id: 'menu', label: language === 'hi' ? 'मेनू' : 'Menu' },
    { id: 'order', label: language === 'hi' ? 'ऑर्डर' : 'Order' },
    { id: 'reserve', label: language === 'hi' ? 'रिज़र्व' : 'Reserve' },
    { id: 'offers', label: language === 'hi' ? 'ऑफ़र' : 'Offers' },
    { id: 'gallery', label: language === 'hi' ? 'गैलरी' : 'Gallery' },
    { id: 'events', label: language === 'hi' ? 'इवेंट्स' : 'Events' },
    { id: 'reviews', label: language === 'hi' ? 'समीक्षा' : 'Reviews' },
    { id: 'contact', label: language === 'hi' ? 'संपर्क' : 'Contact' },
  ];

  const handleLink = (id: string) => {
    setDrawerOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-40">
        {/* Slim rotating announcement bar */}
        <div className="bg-[#14110F] text-[#F4ECE1] h-6 sm:h-7 flex items-center justify-center px-3 text-[10px] sm:text-[11px] tracking-wide overflow-hidden border-b border-[#B98B3E]/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={announcementIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2 whitespace-nowrap truncate"
            >
              <span className="font-medium text-[#E3BFAE]">
                {language === 'hi'
                  ? siteConfig.announcements[announcementIdx].hi
                  : siteConfig.announcements[announcementIdx].en}
              </span>
              <span aria-hidden="true" className="text-[#B98B3E]">·</span>
              <span className="text-[#F4ECE1]/80 hidden sm:inline">
                {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
              </span>
              <span className="text-[#F4ECE1]/80 sm:hidden">
                {openStatus.isOpen ? 'Open Now' : 'Opens 11 AM'}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Glassmorphism sticky navbar */}
        <header
          className={`transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#F4ECE1]/92 dark:bg-[#14110F]/92 backdrop-blur-md border-[#B98B3E]/30 shadow-sm'
              : 'bg-[#F4ECE1]/82 dark:bg-[#14110F]/80 backdrop-blur-md border-[#B98B3E]/15'
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 h-12 sm:h-14 flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Wordmark */}
            <button
              onClick={() => navigate('/')}
              className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#14110F] dark:text-[#F4ECE1] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C4623B] dark:hover:text-[#D67148] transition-colors"
            >
              {siteConfig.brandName}
            </button>

            {/* Primary desktop links */}
            <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#1E1915]/85 dark:text-[#F4ECE1]/85">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLink(link.id)}
                  className="hover:text-[#C4623B] dark:hover:text-[#D67148] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search menu"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={toggleLanguage}
                aria-label="Toggle language"
                className="hidden sm:inline-flex items-center justify-center h-8 px-2.5 rounded-full text-xs font-medium border border-[#B98B3E]/40 text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'en' ? 'हिंदी' : 'EN'}
              </button>

              <button
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open cart (${cartCount} items)`}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C4623B] text-[#FAF5EE] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleLink('order')}
                className="hidden md:inline-flex items-center h-9 px-3.5 rounded-full border border-[#B98B3E]/60 text-xs font-medium text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'ऑनलाइन ऑर्डर' : 'Order Online'}
              </button>

              <button
                onClick={() => handleLink('reserve')}
                className="hidden sm:inline-flex items-center h-9 px-4 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'टेबल बुक करें' : 'Reserve a Table'}
              </button>

              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu drawer"
                className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
              >
                <MenuIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scroll progress bar */}
          <div className="h-[2px] w-full bg-transparent">
            <div
              className="h-full bg-gradient-to-r from-[#C4623B] via-[#B98B3E] to-[#4F5D3A] transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#14110F]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="relative w-full max-w-xs bg-[#F4ECE1] dark:bg-[#14110F] h-full shadow-2xl border-l border-[#B98B3E]/30 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#B98B3E]/25">
                <span className="font-display text-xl font-bold text-[#14110F] dark:text-[#F4ECE1]">
                  {siteConfig.brandName}
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-1 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLink(link.id)}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    scrollToSection('journal');
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#1E1915] dark:text-[#F4ECE1] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'कैफे जर्नल' : 'Journal'}
                </button>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('/admin');
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
                >
                  Admin Console
                </button>
                <div className="pt-4 mt-4 border-t border-[#B98B3E]/25 space-y-2.5">
                  <button
                    onClick={toggleLanguage}
                    className="w-full py-2.5 rounded-xl border border-[#B98B3E]/40 text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer"
                  >
                    {language === 'en' ? 'Switch to हिंदी' : 'Switch to English'}
                  </button>
                  <button
                    onClick={() => handleLink('order')}
                    className="w-full py-2.5 rounded-xl border border-[#C4623B] text-sm font-medium text-[#C4623B] dark:text-[#D67148] cursor-pointer"
                  >
                    {language === 'hi' ? 'ऑनलाइन ऑर्डर करें' : 'Order Online'}
                  </button>
                  <button
                    onClick={() => handleLink('reserve')}
                    className="w-full py-2.5 rounded-xl bg-[#C4623B] text-[#FAF5EE] text-sm font-medium cursor-pointer"
                  >
                    {language === 'hi' ? 'टेबल बुक करें' : 'Reserve a Table'}
                  </button>
                  {!isInstalled && (isInstallable || isIOS) && (
                    <button
                      onClick={() => (isInstallable ? install() : setShowIOSGuide(true))}
                      className="w-full py-2.5 rounded-xl bg-[#4F5D3A] text-[#FAF5EE] text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      Install HOW Cafe App
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 border-t border-[#B98B3E]/25 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                <p className="font-medium text-[#1E1915] dark:text-[#F4ECE1]">
                  {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
                </p>
                <p className="mt-1">{siteConfig.contact.phoneDisplay}</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* iOS install guide modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110F]/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] p-6 border border-[#B98B3E]/40 text-[#1E1915] dark:text-[#F4ECE1]">
            <h3 className="font-display text-xl font-semibold">Install on iPhone / iPad</h3>
            <p className="mt-3 text-sm text-[#5B5046] dark:text-[#CBBBA7] leading-relaxed">
              1. Tap the <strong>Share</strong> icon in your Safari toolbar.<br />
              2. Scroll down and select <strong>Add to Home Screen</strong>.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#C4623B] text-[#FAF5EE] text-sm font-medium cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
