import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  CreditCard,
  Smartphone,
  Banknote,
  Download,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { MENU_CATEGORIES } from '../data/menu';
import { ORDERED_DAY_KEYS } from '../utils/hours';
import { useApp } from '../context/AppContext';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { VegMark } from './VegMark';

export const Footer: React.FC = () => {
  const { scrollToSection, navigate, openStatus, setActiveMenuCategories, language } = useApp();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const hasSocial =
    Boolean(siteConfig.social.instagram) ||
    Boolean(siteConfig.social.facebook) ||
    Boolean(siteConfig.social.youtube);

  return (
    <footer className="bg-[#14110F] text-[#F4ECE1] border-t border-[#B98B3E]/30 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Brand column */}
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4ECE1]">
            {siteConfig.brandName}
          </h2>
          <p className="font-script text-2xl text-[#E3BFAE] mt-1">{siteConfig.tagline}</p>
          <p className="font-hindi text-sm text-[#CBBBA7] mt-0.5">{siteConfig.taglineHindi}</p>

          {siteConfig.isPureVeg && (
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#A7D3A8]">
              <VegMark size="sm" />
              <span>100% Vegetarian Kitchen</span>
            </div>
          )}

          <p className="mt-4 text-xs text-[#CBBBA7] leading-relaxed">
            {siteConfig.priceRangeLabel} · Dine-in, Drive-through &amp; No-contact delivery in Kamla Nagar, Agra.
          </p>

          {!isInstalled && (isInstallable || isIOS) && (
            <button
              onClick={() => (isInstallable ? install() : setShowIOSGuide(true))}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#B98B3E]/60 text-xs font-medium text-[#F4ECE1] hover:bg-[#B98B3E]/20 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Install App
            </button>
          )}

          {hasSocial && (
            <div className="mt-5 flex items-center gap-3">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-[#B98B3E]/40 flex items-center justify-center hover:bg-[#C4623B] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-[#B98B3E]/40 flex items-center justify-center hover:bg-[#C4623B] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {siteConfig.social.youtube && (
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-[#B98B3E]/40 flex items-center justify-center hover:bg-[#C4623B] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Quick Links & Categories */}
        <div>
          <h3 className="text-sm font-semibold text-[#B98B3E] mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-[#CBBBA7]">
            {[
              { id: 'menu', label: 'Full Digital Menu' },
              { id: 'order', label: 'Order / Drive-Through' },
              { id: 'reserve', label: 'Reserve a Table' },
              { id: 'offers', label: 'Offers & Combos' },
              { id: 'events', label: 'Birthday & Events' },
              { id: 'reviews', label: 'Google Reviews' },
              { id: 'journal', label: 'Cafe Journal' },
              { id: 'contact', label: 'Contact & Directions' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-[#F4ECE1] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <h4 className="text-xs font-semibold text-[#B98B3E] mt-6 mb-2.5">Menu Highlights</h4>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#CBBBA7]">
            {MENU_CATEGORIES.slice(0, 10).map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveMenuCategories([cat.id]);
                  scrollToSection('menu');
                }}
                className="hover:text-[#F4ECE1] underline-offset-4 hover:underline cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Weekly Hours */}
        <div>
          <h3 className="text-sm font-semibold text-[#B98B3E] mb-4">Opening Hours</h3>
          <p className="text-xs text-[#E3BFAE] mb-3 font-medium">
            {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
          </p>
          <ul className="space-y-1.5 text-xs">
            {ORDERED_DAY_KEYS.map((key) => {
              const row = siteConfig.hours.schedule[key];
              const isToday = key === openStatus.todayKey;
              return (
                <li
                  key={key}
                  className={`flex items-center justify-between py-1 px-2 rounded-md ${
                    isToday
                      ? 'bg-[#B98B3E]/18 text-[#F4ECE1] font-medium border border-[#B98B3E]/40'
                      : 'text-[#CBBBA7]'
                  }`}
                >
                  <span>
                    {language === 'hi' ? row.labelHi : row.label}
                    {isToday ? ' (Today)' : ''}
                  </span>
                  <span className="tabular-nums">{row.display}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Address & Payments */}
        <div>
          <h3 className="text-sm font-semibold text-[#B98B3E] mb-4">Visit Us</h3>
          <div className="space-y-3 text-sm text-[#CBBBA7]">
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#C4623B] shrink-0 mt-1" />
              <span>{siteConfig.contact.fullAddress}</span>
            </p>
            <p className="text-xs text-[#CBBBA7]/85 pl-6">
              Plus Code: <span className="tabular-nums text-[#F4ECE1]">{siteConfig.contact.plusCode}</span>
            </p>
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-2.5 text-[#F4ECE1] hover:text-[#E3BFAE] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C4623B]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>

          <h4 className="text-xs font-semibold text-[#B98B3E] mt-6 mb-3">Payment Modes Accepted</h4>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#CBBBA7]">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#B98B3E]" />
              UPI
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#B98B3E]" />
              Cards
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Banknote className="w-4 h-4 text-[#B98B3E]" />
              Cash
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs text-[#CBBBA7]">
            <button onClick={() => navigate('/privacy')} className="hover:text-[#F4ECE1] cursor-pointer">
              Privacy
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => navigate('/terms')} className="hover:text-[#F4ECE1] cursor-pointer">
              Terms
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => navigate('/refund')} className="hover:text-[#F4ECE1] cursor-pointer">
              Refund Policy
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => navigate('/admin')} className="hover:text-[#F4ECE1] font-medium text-[#E3BFAE] cursor-pointer">
              Admin Console
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#B98B3E]/20 py-4 px-4 text-center text-xs text-[#CBBBA7]/80">
        © {new Date().getFullYear()} {siteConfig.brandName}, Kamla Nagar, Agra. All rights reserved.
      </div>

      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#1D1815] p-6 border border-[#B98B3E]/40 text-[#F4ECE1]">
            <h3 className="font-display text-xl font-semibold">Install on iPhone / iPad</h3>
            <p className="mt-3 text-sm text-[#CBBBA7]">
              1. Tap the <strong>Share</strong> button in Safari.<br />
              2. Scroll down and tap <strong>Add to Home Screen</strong>.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#C4623B] text-[#FAF5EE] text-sm font-medium cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
