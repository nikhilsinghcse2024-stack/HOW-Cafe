import React, { useMemo, useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES } from '../data/menu';
import { JOURNAL_ARTICLES } from '../data/content';
import { formatRs } from '../utils/hours';
import { VegMark } from './VegMark';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, menuItems, setSelectedItem, navigate } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return menuItems.slice(0, 8);
    return menuItems.filter((item) => {
      const cat = MENU_CATEGORIES.find((c) => c.id === item.category)?.name.toLowerCase() || '';
      return (
        item.name.toLowerCase().includes(q) ||
        cat.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, menuItems]);

  const articleResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return JOURNAL_ARTICLES.filter(
      (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-[#14110F]/65 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative w-full max-w-xl rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/40 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#B98B3E]/25">
              <Search className="w-5 h-5 text-[#C4623B] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pasta, momos, KitKat shake, coffee..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#1E1915] dark:text-[#F4ECE1] placeholder:text-[#5B5046]/65 dark:placeholder:text-[#CBBBA7]/55 focus:outline-none"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
              <p className="px-2 py-1 text-[11px] font-medium text-[#5B5046] dark:text-[#CBBBA7]">
                {query ? `${results.length} matching menu items` : 'Popular searches'}
              </p>
              {results.slice(0, 12).map((item) => {
                const catName = MENU_CATEGORIES.find((c) => c.id === item.category)?.name;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSelectedItem(item);
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#E9DDCB]/70 dark:hover:bg-[#2A231E] transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <VegMark size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">{catName}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#C4623B] dark:text-[#E3BFAE] tabular-nums shrink-0">
                      {item.variants
                        ? `${formatRs(item.variants[0].price)} / ${formatRs(item.variants[1].price)}`
                        : formatRs(item.price)}
                    </span>
                  </button>
                );
              })}

              {results.length === 0 && (
                <p className="text-sm text-center py-6 text-[#5B5046] dark:text-[#CBBBA7]">
                  No items found for &ldquo;{query}&rdquo;. Try searching &ldquo;momo&rdquo;, &ldquo;pasta&rdquo;, or &ldquo;coffee&rdquo;.
                </p>
              )}

              {articleResults.length > 0 && (
                <div className="pt-3 mt-2 border-t border-[#B98B3E]/20">
                  <p className="px-2 py-1 text-[11px] font-medium text-[#5B5046] dark:text-[#CBBBA7]">
                    From the Cafe Journal
                  </p>
                  {articleResults.map((art) => (
                    <button
                      key={art.slug}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(`/journal/${art.slug}`);
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#E9DDCB]/70 dark:hover:bg-[#2A231E] text-left cursor-pointer"
                    >
                      <span className="text-sm text-[#1E1915] dark:text-[#F4ECE1] truncate">{art.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#C4623B] shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
