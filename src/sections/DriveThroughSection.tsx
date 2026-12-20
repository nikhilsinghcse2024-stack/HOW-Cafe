import React from 'react';
import { motion } from 'framer-motion';
import { Car, Clock, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const DriveThroughSection: React.FC = () => {
  const { setPreferredOrderType, scrollToSection } = useApp();

  const steps = [
    {
      num: '01',
      title: 'Pre-order online or on WhatsApp',
      text: 'Pick your burgers, cold coffee, pasta, or momos and choose a convenient pickup slot.',
      icon: ShoppingBag,
    },
    {
      num: '02',
      title: 'Freshly prepared to order',
      text: 'We prepare every item fresh. Pre-ordering saves waiting time during busy evening hours.',
      icon: Clock,
    },
    {
      num: '03',
      title: 'Roll up & collect',
      text: 'Pull past our drive-through pickup opposite Canara Bank & V-Mart, pay at pickup, and enjoy.',
      icon: Car,
    },
  ];

  return (
    <section
      id="drive-through"
      className="py-16 sm:py-20 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Quick Takeaway</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              Drive-Through &amp; Quick Pickup
            </h2>
            <p className="mt-3 text-[15px] text-[#5B5046] dark:text-[#CBBBA7] leading-relaxed max-w-xl">
              Short on time or cruising through Kamla Nagar Main Market? {siteConfig.avgPrepNote}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/25"
              >
                <div className="flex items-center justify-between mb-3">
                  <s.icon className="w-5 h-5 text-[#C4623B]" />
                  <span className="font-display text-lg font-bold text-[#B98B3E] tabular-nums">{s.num}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1]">{s.title}</h3>
                <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                setPreferredOrderType('drive-through');
                scrollToSection('order');
              }}
              className="px-6 py-3 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Pre-order for pickup
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                'Hi HOW Cafe, I would like to pre-order for drive-through pickup.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full border border-[#B98B3E]/60 text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1] inline-flex items-center gap-2 hover:bg-[#FAF5EE] dark:hover:bg-[#2A231E] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#2E7D32] dark:text-[#66BB6A]" />
              Order via WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-[#B98B3E]/35 shadow-md group aspect-[4/3]">
            <SafeImage
              src={siteConfig.images.drinks}
              alt="Chilled cold coffee, chocolate shake and mojito ready for drive-through pickup"
              className="w-full h-full shimmer-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-[#F4ECE1]">
              <p className="text-xs font-medium text-[#E3BFAE]">Pickup Point</p>
              <p className="text-sm font-semibold mt-0.5">{siteConfig.contact.addressLine1}</p>
              <p className="text-xs text-[#F4ECE1]/80 mt-0.5">Open Daily · 11:00 AM – 10:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
