import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Calculator,
  Mail,
  CheckCircle2,
  Instagram,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ORDERED_DAY_KEYS, buildWhatsAppUrl, formatRs } from '../utils/hours';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const ContactSection: React.FC = () => {
  const { openStatus, addEnquiry, addNewsletterEmail, showToast, language } = useApp();

  // Contact form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  // Bill splitter calculator
  const [billTotal, setBillTotal] = useState('600');
  const [billPeople, setBillPeople] = useState('3');

  // Newsletter signup
  const [email, setEmail] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsSent, setNewsSent] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (name.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (message.trim().length < 5) {
      setContactError('Please write a short message.');
      return;
    }
    addEnquiry({
      type: 'contact',
      name: name.trim(),
      phone: phone.trim() || undefined,
      details: message.trim(),
    });
    setContactSent(true);
    setName('');
    setPhone('');
    setMessage('');
    showToast('Message saved! We will get back to you soon.');
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsError('');
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setNewsError('Please enter a valid email address.');
      return;
    }
    addNewsletterEmail(clean);
    addEnquiry({
      type: 'newsletter',
      name: 'Newsletter Subscriber',
      email: clean,
      details: 'Signed up for offers and new menu drops',
    });
    setNewsSent(true);
    setEmail('');
    showToast('Subscribed to HOW Cafe updates!');
  };

  const parsedTotal = Math.max(0, parseFloat(billTotal) || 0);
  const parsedPeople = Math.max(1, parseInt(billPeople, 10) || 1);
  const perPerson = parsedTotal / parsedPeople;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Map & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-script text-2xl text-[#C4623B]">Visit Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
                Find HOW Cafe in Kamla Nagar
              </h2>
              <p className="mt-2 text-sm font-medium text-[#4F5D3A] dark:text-[#9CB37B]">
                {language === 'hi' ? openStatus.labelHi : openStatus.labelEn}
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#B98B3E]/35 h-56 sm:h-72 bg-[#EDE2D3]">
              <iframe
                title="HOW Cafe Kamla Nagar Agra location map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <div className="space-y-3 text-sm text-[#1E1915] dark:text-[#F4ECE1]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#C4623B] shrink-0 mt-1" />
                <span>{siteConfig.contact.fullAddress}</span>
              </p>
              <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] pl-6">
                Landmarks: {siteConfig.contact.landmarks.join(' · ')} · Plus Code:{' '}
                <span className="tabular-nums font-medium">{siteConfig.contact.plusCode}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <a
                href={siteConfig.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 sm:px-5 py-2.5 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" /> Get Directions
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="px-4 sm:px-5 py-2.5 rounded-full border border-[#B98B3E]/60 text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] inline-flex items-center gap-1.5 sm:gap-2 hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C4623B]" /> {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(siteConfig.contact.whatsappDefaultMessage)}
                target="_blank"
                rel="noreferrer"
                className="px-4 sm:px-5 py-2.5 rounded-full bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold inline-flex items-center gap-1.5 sm:gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Weekly Hours & Contact Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mb-4">
                Weekly Opening Hours
              </h3>
              <div className="space-y-1.5 text-sm">
                {ORDERED_DAY_KEYS.map((key) => {
                  const row = siteConfig.hours.schedule[key];
                  const isToday = key === openStatus.todayKey;
                  return (
                    <div
                      key={key}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg ${
                        isToday
                          ? 'bg-[#C4623B]/12 border border-[#C4623B]/40 font-semibold text-[#1E1915] dark:text-[#F4ECE1]'
                          : 'text-[#5B5046] dark:text-[#CBBBA7]'
                      }`}
                    >
                      <span>
                        {language === 'hi' ? row.labelHi : row.label}
                        {isToday ? ' · Today' : ''}
                      </span>
                      <span className="tabular-nums">{row.display}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleContact}
              className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-5 sm:p-6 space-y-3.5"
            >
              <h3 className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                Send Us a Message
              </h3>
              {contactSent && (
                <div className="flex items-center gap-2 text-xs text-[#4F5D3A] dark:text-[#9CB37B] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Thanks! Your message has been received.
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Questions, feedback, or group requests..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
              />
              {contactError && <p className="text-xs text-[#A52E22] dark:text-[#F29C94]">{contactError}</p>}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-sm font-medium cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Bill Splitter & Newsletter Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#B98B3E]/25">
          <div className="rounded-2xl bg-[#EDE2D3] dark:bg-[#1B1613] border border-[#B98B3E]/30 p-6">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-5 h-5 text-[#C4623B]" />
              <h3 className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                Group Bill Splitter
              </h3>
            </div>
            <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mb-4">
              Coming with friends? Quickly divide your cafe bill per person.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-[11px] font-medium block mb-1">Total Bill (₹)</label>
                <input
                  type="number"
                  min={0}
                  value={billTotal}
                  onChange={(e) => setBillTotal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium block mb-1">People</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={billPeople}
                  onChange={(e) => setBillPeople(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm tabular-nums"
                />
              </div>
            </div>
            <p className="text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1]">
              Each person pays:{' '}
              <span className="font-display text-2xl font-bold text-[#C4623B] tabular-nums ml-1">
                {formatRs(Math.ceil(perPerson))}
              </span>
            </p>
          </div>

          <div className="rounded-2xl bg-[#14110F] text-[#F4ECE1] border border-[#B98B3E]/35 p-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-5 h-5 text-[#E3BFAE]" />
              <h3 className="font-display text-xl font-bold">Get offers and new menu drops</h3>
            </div>
            <p className="text-xs text-[#CBBBA7] mb-4">
              No spam—just seasonal drinks, student combos, and HOW Cafe news.
            </p>
            {newsSent ? (
              <p className="text-sm text-[#A7D3A8] font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> You&apos;re subscribed!
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 rounded-full bg-[#251F1B] border border-[#B98B3E]/40 text-sm text-[#F4ECE1] placeholder:text-[#CBBBA7]/60 focus:outline-none focus:border-[#E3BFAE]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
            {newsError && <p className="text-xs text-[#F29C94] mt-2">{newsError}</p>}
          </div>
        </div>

        {/* Conditional Instagram Grid (hidden while siteConfig.social.instagram is empty) */}
        {siteConfig.social.instagram && (
          <div className="pt-8 border-t border-[#B98B3E]/25">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-2xl font-bold text-[#1E1915] dark:text-[#F4ECE1] flex items-center gap-2">
                <Instagram className="w-5 h-5 text-[#C4623B]" /> Follow HOW Cafe
              </h3>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#C4623B] hover:underline"
              >
                Open Instagram
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                siteConfig.images.drinks,
                siteConfig.images.burgerFries,
                siteConfig.images.momos,
                siteConfig.images.pastaGarlic,
              ].map((src, i) => (
                <a
                  key={i}
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square rounded-xl overflow-hidden border border-[#B98B3E]/25"
                >
                  <SafeImage src={src} alt={`HOW Cafe Instagram moment ${i + 1}`} className="w-full h-full" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
