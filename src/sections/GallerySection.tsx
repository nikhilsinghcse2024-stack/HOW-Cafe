import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { GALLERY_ITEMS, REEL_HIGHLIGHTS } from '../data/content';
import { SafeImage } from '../components/SafeImage';

const FILTERS = ['All', 'Food', 'Drinks', 'Desserts', 'Ambience', 'Events'];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  const visible = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Visual Moments</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              Gallery &amp; Highlights
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  filter === f
                    ? 'bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F]'
                    : 'bg-[#FAF5EE] dark:bg-[#231D19] text-[#5B5046] dark:text-[#CBBBA7] border border-[#B98B3E]/25 hover:border-[#C4623B]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
          {visible.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-[#B98B3E]/30 text-left cursor-pointer"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                objectPosition={item.imgPos}
                className={`w-full ${idx % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'} shimmer-overlay`}
                imgClassName="group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/82 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 text-[#F4ECE1]">
                <p className="text-[10px] sm:text-[11px] text-[#E3BFAE] font-medium">{item.category}</p>
                <p className="font-display text-sm sm:text-base font-semibold leading-snug">{item.title}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Reels / Vertical Video Highlights */}
        <div className="mt-14 pt-10 border-t border-[#B98B3E]/25">
          <div className="mb-5">
            <p className="font-script text-2xl text-[#B98B3E]">Quick Reels</p>
            <h3 className="font-display text-2xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
              Behind the Counter
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {REEL_HIGHLIGHTS.map((reel) => (
              <div
                key={reel.id}
                onClick={() =>
                  setLightboxItem({
                    id: reel.id,
                    category: reel.tag,
                    title: reel.title,
                    caption: `Reel highlight · ${reel.duration}`,
                    image: reel.image,
                    imgPos: reel.imgPos,
                  })
                }
                className="relative aspect-[9/14] rounded-2xl overflow-hidden border border-[#B98B3E]/30 group cursor-pointer"
              >
                <SafeImage
                  src={reel.image}
                  alt={reel.title}
                  objectPosition={reel.imgPos}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-[#14110F]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-[#F4ECE1]/90 text-[#14110F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-[#F4ECE1]">
                  <p className="text-[11px] text-[#E3BFAE] tabular-nums">{reel.tag} · {reel.duration}</p>
                  <p className="text-sm font-semibold leading-snug mt-0.5">{reel.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14110F]/85 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-[#1D1815] border border-[#B98B3E]/40"
            >
              <button
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#14110F]/80 text-[#F4ECE1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                objectPosition={lightboxItem.imgPos}
                className="w-full max-h-[70vh] aspect-[4/3]"
              />
              <div className="p-4 text-[#F4ECE1]">
                <p className="text-xs text-[#E3BFAE] font-medium">{lightboxItem.category}</p>
                <h4 className="font-display text-xl font-semibold mt-0.5">{lightboxItem.title}</h4>
                <p className="text-sm text-[#CBBBA7] mt-1">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
