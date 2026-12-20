import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Flame, Heart, Plus, X, SlidersHorizontal, ArrowLeft, ShoppingBag } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menu';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { formatRs } from '../utils/hours';
import { VegMark } from '../components/VegMark';
import { CategoryAnimatedIcon } from '../components/PlayfulIcons';
import { SafeImage } from '../components/SafeImage';

export const MenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const {
    menuItems,
    addToCart,
    setSelectedItem,
    favourites,
    toggleFavourite,
    activeMenuCategories,
    setActiveMenuCategories,
    language,
    navigate,
    scrollToSection,
    cartCount,
  } = useApp();

  const [query, setQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under100' | '100to150' | 'over150'>('all');
  const [tagFilter, setTagFilter] = useState<'all' | 'special' | 'favourite' | 'saved'>('all');
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');
  const [activeCat, setActiveCat] = useState<string>(MENU_CATEGORIES[0].id);
  const [showFilters, setShowFilters] = useState(false);

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll-spy for category pills
  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 210;
      let current = MENU_CATEGORIES[0].id;
      for (const cat of MENU_CATEGORIES) {
        const el = sectionRefs.current[cat.id];
        if (el && el.offsetTop <= marker) current = cat.id;
      }
      setActiveCat(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = menuItems.filter((item) => {
      if (activeMenuCategories && !activeMenuCategories.includes(item.category)) return false;
      if (spicyOnly && !item.isSpicy) return false;
      if (tagFilter === 'special' && !item.tags.includes("How's Special")) return false;
      if (tagFilter === 'favourite' && !item.tags.includes('Guest favourite')) return false;
      if (tagFilter === 'saved' && !favourites.includes(item.id)) return false;
      if (priceFilter === 'under100' && item.price >= 100) return false;
      if (priceFilter === '100to150' && (item.price < 100 || item.price > 150)) return false;
      if (priceFilter === 'over150' && item.price <= 150) return false;
      if (q) {
        const catName = MENU_CATEGORIES.find((c) => c.id === item.category)?.name.toLowerCase() || '';
        return (
          item.name.toLowerCase().includes(q) ||
          catName.includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [menuItems, query, activeMenuCategories, spicyOnly, tagFilter, favourites, priceFilter, sortBy]);

  const jumpToCategory = (catId: string) => {
    setActiveCat(catId);
    if (activeMenuCategories && !activeMenuCategories.includes(catId)) {
      setActiveMenuCategories(null);
      window.setTimeout(() => {
        const el = sectionRefs.current[catId];
        if (el) window.scrollTo({ top: el.offsetTop - 160, behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = sectionRefs.current[catId];
    if (el) window.scrollTo({ top: el.offsetTop - 160, behavior: 'smooth' });
  };

  const resetAllFilters = () => {
    setQuery('');
    setPriceFilter('all');
    setTagFilter('all');
    setSpicyOnly(false);
    setSortBy('default');
    setActiveMenuCategories(null);
  };

  const hasActiveFilter =
    Boolean(query) ||
    priceFilter !== 'all' ||
    tagFilter !== 'all' ||
    spicyOnly ||
    sortBy !== 'default' ||
    activeMenuCategories !== null;

  return (
    <section
      id="menu"
      className={`${standalone ? 'py-8 sm:py-12 min-h-[75vh]' : 'py-16 sm:py-24'} bg-[#F4ECE1] dark:bg-[#14110F]`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {standalone && (
          <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#B98B3E]/25">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === 'hi' ? 'होम पर वापस जाएँ' : 'Back to Home'}
            </button>
            <button
              onClick={() => scrollToSection('order')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {language === 'hi' ? 'ऑर्डर करें' : 'Go to Order'}{cartCount > 0 ? ` (${cartCount})` : ''}
            </button>
          </div>
        )}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">
              {language === 'hi' ? '100% शुद्ध शाकाहारी' : '100% Pure Vegetarian'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              {language === 'hi' ? 'हमारा पूरा मेनू' : 'Digital Menu'}
            </h2>
            <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <VegMark size="sm" /> All items are vegetarian
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {siteConfig.taxInclusive ? 'Inclusive of all taxes' : 'Prices as per menu'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{filteredItems.length} items shown</span>
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-[#5B5046] dark:text-[#CBBBA7] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search menu items..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 text-sm text-[#1E1915] dark:text-[#F4ECE1] focus:outline-none focus:border-[#C4623B]"
              />
            </div>
            <button
              onClick={() => setShowFilters((s) => !s)}
              className={`h-10 px-4 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                showFilters || hasActiveFilter
                  ? 'border-[#C4623B] bg-[#C4623B] text-[#FAF5EE]'
                  : 'border-[#B98B3E]/40 bg-[#FAF5EE] dark:bg-[#1D1815] text-[#1E1915] dark:text-[#F4ECE1]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter
            </button>
          </div>
        </div>

        {/* Collapsible Filter Controls */}
        {(showFilters || hasActiveFilter) && (
          <div className="mb-6 p-3.5 sm:p-4 rounded-2xl bg-[#EDE2D3] dark:bg-[#1D1815] border border-[#B98B3E]/25 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as typeof priceFilter)}
              aria-label="Filter by price"
              className="px-3 py-2 rounded-lg bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-xs font-medium text-[#1E1915] dark:text-[#F4ECE1]"
            >
              <option value="all">All prices</option>
              <option value="under100">Under ₹100</option>
              <option value="100to150">₹100 – ₹150</option>
              <option value="over150">Above ₹150</option>
            </select>

            <select
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value as typeof tagFilter)}
              aria-label="Filter by tag"
              className="px-3 py-2 rounded-lg bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-xs font-medium text-[#1E1915] dark:text-[#F4ECE1]"
            >
              <option value="all">All tags</option>
              <option value="special">How&apos;s Special</option>
              <option value="favourite">Guest favourite</option>
              <option value="saved">My Favourites ({favourites.length})</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort items"
              className="px-3 py-2 rounded-lg bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-xs font-medium text-[#1E1915] dark:text-[#F4ECE1]"
            >
              <option value="default">Menu order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

            <button
              onClick={() => setSpicyOnly((s) => !s)}
              className={`px-3 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer transition-colors ${
                spicyOnly
                  ? 'bg-[#C4623B] text-[#FAF5EE] border-[#C4623B]'
                  : 'bg-[#FAF5EE] dark:bg-[#14110F] border-[#B98B3E]/35 text-[#1E1915] dark:text-[#F4ECE1]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" /> Spicy only
            </button>

            {activeMenuCategories && (
              <span className="text-xs text-[#C4623B] font-medium">
                Mood filter active ({activeMenuCategories.length} categories)
              </span>
            )}

            {hasActiveFilter && (
              <button
                onClick={resetAllFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Clear filters
              </button>
            )}
          </div>
        )}

        {/* Sticky Category Tabs */}
        <div className="sticky top-[74px] sm:top-[84px] z-20 -mx-4 px-3 sm:px-4 lg:mx-0 lg:px-0 py-2.5 sm:py-3 bg-[#F4ECE1]/95 dark:bg-[#14110F]/95 backdrop-blur-md border-b border-[#B98B3E]/25 mb-8 sm:mb-10">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {MENU_CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => jumpToCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F]'
                      : 'text-[#5B5046] dark:text-[#CBBBA7] hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B]'
                  }`}
                >
                  {language === 'hi' ? cat.nameHi : cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Sections */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25">
            <p className="font-display text-xl text-[#1E1915] dark:text-[#F4ECE1]">
              No matching dishes found
            </p>
            <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-1">
              Try clearing your search or adjusting the price/spicy filters.
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-4 px-5 py-2 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-medium cursor-pointer"
            >
              Show full menu
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {MENU_CATEGORIES.map((cat) => {
              const catItems = filteredItems.filter((i) => i.category === cat.id);
              if (catItems.length === 0) return null;

              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    sectionRefs.current[cat.id] = el;
                  }}
                >
                  <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#B98B3E]/30">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EDE2D3] dark:bg-[#231D19] border border-[#B98B3E]/30 flex items-center justify-center text-[#1E1915] dark:text-[#F4ECE1] shrink-0">
                        <CategoryAnimatedIcon icon={cat.icon} className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                          {language === 'hi' ? cat.nameHi : cat.name}
                        </h3>
                        <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                          {catItems.length} {catItems.length === 1 ? 'item' : 'items'}
                          {cat.note ? ` · ${cat.note}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="hidden sm:block w-24 h-14 rounded-xl overflow-hidden border border-[#B98B3E]/25 shrink-0">
                      <SafeImage
                        src={cat.image}
                        alt={cat.name}
                        objectPosition={cat.imgPos}
                        className="w-full h-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catItems.map((item) => {
                      const isFav = favourites.includes(item.id);
                      const priceDisplay = item.variants
                        ? `${formatRs(item.variants[0].price)} / ${formatRs(item.variants[1].price)}`
                        : formatRs(item.price);

                      return (
                        <article
                          key={item.id}
                          className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25 hover:border-[#C4623B]/60 transition-colors flex flex-col justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <VegMark size="sm" />
                                <h4
                                  onClick={() => setSelectedItem(item)}
                                  className="text-[15px] sm:text-base font-semibold text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer hover:text-[#C4623B] transition-colors leading-snug"
                                >
                                  {item.name}
                                </h4>
                              </div>
                              <button
                                onClick={() => toggleFavourite(item.id)}
                                aria-label={`Favourite ${item.name}`}
                                className="text-[#5B5046]/60 hover:text-[#C4623B] shrink-0 cursor-pointer"
                              >
                                <Heart className={`w-4 h-4 ${isFav ? 'fill-[#C4623B] text-[#C4623B]' : ''}`} />
                              </button>
                            </div>

                            <div className="mt-1 pl-5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={
                                    tag === 'Spicy'
                                      ? 'text-[#C4623B] inline-flex items-center gap-0.5'
                                      : tag === "How's Special"
                                      ? 'text-[#B98B3E]'
                                      : 'text-[#4F5D3A] dark:text-[#9CB37B]'
                                  }
                                >
                                  {tag === 'Spicy' && <Flame className="w-3 h-3" />}
                                  {tag}
                                </span>
                              ))}
                              {item.variants && (
                                <span className="text-[#5B5046] dark:text-[#CBBBA7]">
                                  Veg / Paneer &amp; Corn
                                </span>
                              )}
                              {item.unit && (
                                <span className="text-[#5B5046] dark:text-[#CBBBA7]">{item.unit}</span>
                              )}
                            </div>

                            <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 pl-5 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <div className="pt-3 pl-5 border-t border-[#B98B3E]/15 flex items-center justify-between gap-2">
                            <span className="font-display text-lg font-bold text-[#1E1915] dark:text-[#F4ECE1] tabular-nums">
                              {priceDisplay}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => setSelectedItem(item)}
                                className="text-xs text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#1E1915] dark:hover:text-[#F4ECE1] cursor-pointer"
                              >
                                Details
                              </button>
                              <button
                                onClick={(e) => {
                                  if (item.variants && item.variants.length > 0) {
                                    setSelectedItem(item);
                                  } else {
                                    addToCart(item, { event: e });
                                  }
                                }}
                                className="px-3 py-1.5 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                {item.variants ? 'Select' : 'Add'}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
