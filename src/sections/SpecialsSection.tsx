import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { HOWS_SPECIAL_IDS, GUEST_FAVOURITE_IDS, MENU_CATEGORIES } from '../data/menu';
import { useApp } from '../context/AppContext';
import { formatRs } from '../utils/hours';
import { SafeImage } from '../components/SafeImage';
import { VegMark } from '../components/VegMark';

export const SpecialsSection: React.FC = () => {
  const { menuItems, setSelectedItem, addToCart } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);

  const specials = HOWS_SPECIAL_IDS.map((id) => menuItems.find((i) => i.id === id)).filter(Boolean);
  const favourites = GUEST_FAVOURITE_IDS.map((id) => menuItems.find((i) => i.id === id)).filter(Boolean);

  const scrollTrack = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="specials" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* How's Specials */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Signature Picks</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              How&apos;s Specials
            </h2>
            <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2">
              Our four house-special dishes, crafted and priced honestly for everyday cravings.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specials.map((item) => {
            if (!item) return null;
            const cat = MENU_CATEGORIES.find((c) => c.id === item.category);
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl overflow-hidden bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 flex flex-col"
              >
                <div
                  onClick={() => setSelectedItem(item)}
                  className="relative aspect-[4/3] overflow-hidden cursor-pointer shimmer-overlay"
                >
                  <SafeImage
                    src={cat?.image || ''}
                    alt={item.name}
                    objectPosition={cat?.imgPos || 'center'}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#C4623B] dark:text-[#E3BFAE] font-medium mb-1">
                      <VegMark size="sm" />
                      <span>How&apos;s Special</span>
                    </div>
                    <h3
                      onClick={() => setSelectedItem(item)}
                      className="font-display text-lg font-semibold text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer hover:text-[#C4623B] transition-colors"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#B98B3E]/20 flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1] tabular-nums">
                      {formatRs(item.price)}
                    </span>
                    <button
                      onClick={(e) => addToCart(item, { event: e })}
                      className="px-3.5 py-1.5 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Guest Favourites Carousel */}
        <div className="mt-16 pt-12 border-t border-[#B98B3E]/25">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-script text-2xl text-[#B98B3E]">Most Ordered</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                Guest Favourites
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll left"
                className="w-9 h-9 rounded-full border border-[#B98B3E]/50 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTrack(1)}
                aria-label="Scroll right"
                className="w-9 h-9 rounded-full border border-[#B98B3E]/50 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {favourites.map((item) => {
              if (!item) return null;
              const cat = MENU_CATEGORIES.find((c) => c.id === item.category);
              const priceLabel = item.variants
                ? `${formatRs(item.variants[0].price)} / ${formatRs(item.variants[1].price)}`
                : formatRs(item.price);
              return (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[235px] sm:w-[280px] group rounded-2xl overflow-hidden bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25 flex flex-col"
                >
                  <div
                    onClick={() => setSelectedItem(item)}
                    className="relative aspect-[4/3] overflow-hidden cursor-pointer shimmer-overlay"
                  >
                    <SafeImage
                      src={cat?.image || ''}
                      alt={item.name}
                      objectPosition={cat?.imgPos || 'center'}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[#5B5046] dark:text-[#CBBBA7] mb-1">
                        <VegMark size="sm" />
                        <span>{item.tags[0] || cat?.name}</span>
                      </div>
                      <h4
                        onClick={() => setSelectedItem(item)}
                        className="font-display text-base font-semibold text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer hover:text-[#C4623B]"
                      >
                        {item.name}
                      </h4>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#B98B3E]/15 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1E1915] dark:text-[#F4ECE1] tabular-nums">
                        {priceLabel}
                      </span>
                      <button
                        onClick={(e) => {
                          if (item.variants && item.variants.length > 0) {
                            setSelectedItem(item);
                          } else {
                            addToCart(item, { event: e });
                          }
                        }}
                        className="text-xs font-semibold text-[#C4623B] dark:text-[#E3BFAE] hover:underline cursor-pointer"
                      >
                        {item.variants ? 'Choose variant' : '+ Add'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
