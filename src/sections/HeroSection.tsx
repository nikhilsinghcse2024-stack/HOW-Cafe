import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Utensils, Car, Package, ArrowRight, IndianRupee, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { VegMark } from '../components/VegMark';
import { SteamingCupIcon, BubblingGlassIcon } from '../components/PlayfulIcons';

export const HeroSection: React.FC = () => {
  const { scrollToSection, openStatus, language, setPreferredOrderType } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const marqueeItems = [
    'COFFEE',
    'SHAKES',
    'SNACKS',
    'MEALS',
    '100% VEGETARIAN',
    'DRIVE-THROUGH',
    'KAMLA NAGAR, AGRA',
  ];

  return (
    <section id="home" ref={ref} className="relative pt-[74px] sm:pt-[84px] overflow-hidden">
      <div className="relative min-h-[calc(100svh-126px)] sm:min-h-[calc(100svh-84px)] max-h-[860px] flex items-center">
        {/* Parallax cinematic backdrop */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 -top-10 -bottom-10">
          <img
            src={siteConfig.images.hero}
            alt="HOW Cafe warm golden-hour interior in Kamla Nagar, Agra"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/94 via-[#14110F]/64 to-[#14110F]/48" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/88 via-[#14110F]/42 to-transparent" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-10 sm:py-20 w-full">
          <div className="max-w-2xl text-[#F4ECE1]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col items-start gap-1.5 text-[11px] sm:text-sm font-medium text-[#E3BFAE] mb-3 sm:mb-4"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E3BFAE] shrink-0" />
                <span>Kamla Nagar Main Market, Agra</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                {openStatus.isOpen ? (
                  <>
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A7D3A8] shrink-0" />
                    <span className="text-[#A7D3A8]">
                      {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
                    </span>
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E3BFAE] shrink-0" />
                    <span className="text-[#E3BFAE]">
                      {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
                    </span>
                  </>
                )}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display font-bold leading-[1.06] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 8.5vw, 4.75rem)' }}
            >
              {siteConfig.brandName}
              <span className="block font-script font-medium text-[#E3BFAE] mt-1.5 sm:mt-2 text-[0.72em] leading-none">
                {language === 'hi' ? siteConfig.taglineHindi : siteConfig.tagline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-4 sm:mt-5 text-[14px] sm:text-lg text-[#F4ECE1]/88 leading-relaxed max-w-xl"
            >
              {language === 'hi'
                ? 'कमला नगर, आगरा में केनरा बैंक और वी-मार्ट के सामने एक आरामदायक, 100% शाकाहारी कैफ़े। कॉफ़ी, शेक्स, पास्ता, मोमोज़ और ड्राइव-थ्रू पिकअप—प्रति व्यक्ति ₹200 तक।'
                : 'Your warm, easy-going 100% vegetarian cafe opposite Canara Bank & V-Mart, Kaveri Kunj. Fresh cold coffee, thick shakes, pasta, momos & burgers—with dine-in, drive-through, and no-contact delivery.'}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3"
            >
              <button
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {language === 'hi' ? 'मेनू देखें' : 'View Menu'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
                <button
                  onClick={() => {
                    setPreferredOrderType('drive-through');
                    scrollToSection('order');
                  }}
                  className="px-4 sm:px-6 py-3 rounded-full bg-[#F4ECE1] hover:bg-[#E9DDCB] text-[#14110F] text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center"
                >
                  {language === 'hi' ? 'अभी ऑर्डर करें' : 'Order Now'}
                </button>
                <button
                  onClick={() => scrollToSection('reserve')}
                  className="px-4 sm:px-6 py-3 rounded-full border border-[#B98B3E]/80 bg-[#14110F]/45 hover:bg-[#14110F]/70 text-[#F4ECE1] text-xs sm:text-sm font-medium transition-colors cursor-pointer text-center"
                >
                  {language === 'hi' ? 'टेबल रिज़र्व करें' : 'Reserve a Table'}
                </button>
              </div>
            </motion.div>

            {/* Clean unboxed trust metadata strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-[#B98B3E]/35 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-[11px] sm:text-sm text-[#F4ECE1]/90"
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="w-4 h-4 text-[#CFA355] fill-[#CFA355]" />
                <span className="tabular-nums">{siteConfig.rating.ratingValue}</span> Google rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Car className="w-4 h-4 text-[#E3BFAE]" /> Drive-through
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-[#E3BFAE]" /> Dine-in
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Package className="w-4 h-4 text-[#E3BFAE]" /> No-contact delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-[#E3BFAE]" /> {siteConfig.priceRangeLabel}
              </span>
              {siteConfig.isPureVeg && (
                <span className="inline-flex items-center gap-1.5 text-[#A7D3A8] font-medium">
                  <VegMark size="sm" /> 100% Vegetarian
                </span>
              )}
            </motion.div>
          </div>

          {/* Playful floating decorative icons (desktop) */}
          <div className="hidden lg:flex items-center gap-5 absolute bottom-12 right-8 text-[#F4ECE1]/85">
            <div className="flex flex-col items-center gap-1">
              <SteamingCupIcon className="w-9 h-9" />
              <span className="text-[11px] font-script text-[#E3BFAE]">Brewed fresh</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <BubblingGlassIcon className="w-9 h-9" />
              <span className="text-[11px] font-script text-[#E3BFAE]">Served chilled</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="bg-[#14110F] text-[#F4ECE1] border-y border-[#B98B3E]/35 py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-medium tracking-[0.18em]">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((word, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{word}</span>
              <span className="text-[#C4623B]" aria-hidden="true">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
