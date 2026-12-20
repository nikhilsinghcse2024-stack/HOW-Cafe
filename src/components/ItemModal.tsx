import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Heart, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES } from '../data/menu';
import { formatRs } from '../utils/hours';
import { SafeImage } from './SafeImage';
import { VegMark } from './VegMark';

export const ItemModal: React.FC = () => {
  const { selectedItem, setSelectedItem, addToCart, favourites, toggleFavourite } = useApp();
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setVariantIdx(0);
    setQty(1);
    setNotes('');
  }, [selectedItem]);

  const cat = selectedItem ? MENU_CATEGORIES.find((c) => c.id === selectedItem.category) : null;
  const activeVariant = selectedItem?.variants?.[variantIdx];
  const unitPrice = activeVariant?.price ?? selectedItem?.price ?? 0;
  const isFav = selectedItem ? favourites.includes(selectedItem.id) : false;

  return (
    <AnimatePresence>
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="absolute inset-0 bg-[#14110F]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-lg rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="relative h-52 sm:h-60 shrink-0">
              <SafeImage
                src={cat?.image || ''}
                alt={selectedItem.name}
                objectPosition={cat?.imgPos || 'center'}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/70 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedItem(null)}
                aria-label="Close item modal"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#14110F]/70 text-[#F4ECE1] flex items-center justify-center hover:bg-[#14110F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleFavourite(selectedItem.id)}
                aria-label="Toggle favourite"
                className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#14110F]/70 text-[#F4ECE1] flex items-center justify-center hover:bg-[#14110F] cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-[#C4623B] text-[#C4623B]' : ''}`} />
              </button>
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-[#F4ECE1]">
                <span className="text-xs font-medium tracking-wide opacity-90">{cat?.name}</span>
                <span className="font-display text-2xl font-bold tabular-nums">{formatRs(unitPrice)}</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <VegMark size="md" />
                  <h3 className="font-display text-2xl font-semibold text-[#1E1915] dark:text-[#F4ECE1]">
                    {selectedItem.name}
                  </h3>
                  {selectedItem.isSpicy && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C4623B]">
                      <Flame className="w-3.5 h-3.5" /> Spicy
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 leading-relaxed">
                  {selectedItem.description}
                </p>
                {selectedItem.unit && (
                  <p className="text-xs text-[#B98B3E] mt-1 font-medium">{selectedItem.unit}</p>
                )}
              </div>

              {selectedItem.variants && selectedItem.variants.length > 0 && (
                <div>
                  <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-2">
                    Choose variant
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {selectedItem.variants.map((v, idx) => (
                      <button
                        key={v.label}
                        onClick={() => setVariantIdx(idx)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          idx === variantIdx
                            ? 'border-[#C4623B] bg-[#C4623B]/10 text-[#1E1915] dark:text-[#F4ECE1]'
                            : 'border-[#B98B3E]/30 hover:bg-[#E9DDCB]/60 dark:hover:bg-[#2A231E]'
                        }`}
                      >
                        <p className="text-sm font-medium">{v.label}</p>
                        <p className="text-xs text-[#C4623B] dark:text-[#E3BFAE] font-semibold tabular-nums mt-0.5">
                          {formatRs(v.price)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Special notes (optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Less spicy, extra oregano, no onion..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm text-[#1E1915] dark:text-[#F4ECE1] placeholder:text-[#5B5046]/60 dark:placeholder:text-[#CBBBA7]/50 focus:outline-none focus:border-[#C4623B]"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#B98B3E]/20">
                <div className="flex items-center border border-[#B98B3E]/45 rounded-full overflow-hidden">
                  <button
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
                  <button
                    onClick={() => setQty((n) => Math.min(20, n + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={(e) => {
                    addToCart(selectedItem, {
                      variantLabel: activeVariant?.label,
                      unitPrice,
                      quantity: qty,
                      notes,
                      event: e,
                    });
                    setSelectedItem(null);
                  }}
                  className="flex-1 py-3 px-5 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold transition-colors tabular-nums cursor-pointer"
                >
                  Add to order · {formatRs(unitPrice * qty)}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
