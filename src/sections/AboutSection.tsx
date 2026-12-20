import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

const AnimatedCounter: React.FC<{ target: number; suffix?: string; decimals?: number }> = ({
  target,
  suffix = '',
  decimals = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else setVal(target);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const AboutSection: React.FC = () => {
  const { language, scrollToSection } = useApp();

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative group min-h-[300px] lg:min-h-[440px]"
        >
          <SafeImage
            src={siteConfig.images.pastaGarlic}
            alt="Creamy mix sauce pasta and garlic bread served at HOW Cafe"
            className="w-full h-full rounded-2xl shimmer-overlay border border-[#B98B3E]/30"
          />
          <div className="absolute bottom-3 right-3 sm:-bottom-5 sm:-right-5 bg-[#FAF5EE]/95 dark:bg-[#1D1815]/95 backdrop-blur-xs border border-[#B98B3E]/40 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3.5 shadow-lg">
            <p className="font-script text-xl sm:text-2xl text-[#C4623B] leading-none">Pure Veg</p>
            <p className="text-[11px] sm:text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-0.5">
              Opposite Canara Bank &amp; V-Mart
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <p className="font-script text-2xl text-[#C4623B]">
            {language === 'hi' ? 'हमारी कहानी' : 'Our Story'}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1 leading-tight text-balance">
            {language === 'hi'
              ? 'अच्छा खाना, आसान माहौल और दोस्त वाला अंदाज़।'
              : 'Warm vibes, honest prices, and food made to share.'}
          </h2>
          <p className="mt-4 sm:mt-5 text-[14px] sm:text-base text-[#5B5046] dark:text-[#CBBBA7] leading-relaxed max-w-xl">
            HOW Cafe started with a simple idea in Kamla Nagar: create a cozy, welcoming hangout where
            students, couples, families, and office-goers can all feel right at home—without fancy prices
            or stiff rules.
          </p>
          <p className="mt-3 text-[14px] sm:text-base text-[#5B5046] dark:text-[#CBBBA7] leading-relaxed max-w-xl">
            Every dish across our 19 menu categories is 100% vegetarian and prepared fresh to order—from
            ₹60 hot coffees and frothy cold coffees to cheesy sandwiches, crispy kurkure momos, baked pastas,
            and sizzling brownies.
          </p>

          {/* Animated Counters */}
          <div className="mt-7 sm:mt-8 pt-6 sm:pt-7 border-t border-[#B98B3E]/30 grid grid-cols-3 gap-2.5 sm:gap-6">
            {siteConfig.counters.map((c) => (
              <div key={c.id}>
                <p className="font-display text-xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                  <AnimatedCounter target={c.value} suffix={c.suffix} decimals={c.decimals || 0} />
                </p>
                <p className="text-[11px] sm:text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1 leading-snug">
                  {language === 'hi' ? c.labelHi : c.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToSection('menu')}
              className="px-5 py-2.5 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Explore Our Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 rounded-full border border-[#B98B3E]/60 text-[#1E1915] dark:text-[#F4ECE1] text-sm font-medium hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] transition-colors cursor-pointer"
            >
              Find Us in Kamla Nagar
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
