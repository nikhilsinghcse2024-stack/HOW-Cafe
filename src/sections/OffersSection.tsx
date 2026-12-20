import React, { useEffect, useState } from 'react';
import { Coffee, Gift, Plus, Tag, MessageCircle } from 'lucide-react';
import { OFFER_OF_THE_DAY } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl, formatRs } from '../utils/hours';
import { SafeImage } from '../components/SafeImage';

export const OffersSection: React.FC = () => {
  const { offers, menuItems, addToCart, loyaltyStamps, setLoyaltyStamps, addEnquiry, showToast } = useApp();
  const [giftName, setGiftName] = useState('');
  const [giftAmount, setGiftAmount] = useState('500');
  const [giftSent, setGiftSent] = useState(false);

  // Subtle festive countdown to end of today (placeholder)
  const [timeLeft, setTimeLeft] = useState({ h: 4, m: 22, s: 18 });
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      const end = new Date();
      end.setHours(22, 0, 0, 0);
      let diff = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const h = Math.floor(diff / 3600);
      diff -= h * 3600;
      const m = Math.floor(diff / 60);
      const s = diff - m * 60;
      setTimeLeft({ h, m, s });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const addComboToCart = (itemIds: string[], e: React.MouseEvent) => {
    itemIds.forEach((id) => {
      const found = menuItems.find((m) => m.id === id);
      if (found) addToCart(found, { event: e });
    });
  };

  const handleGiftEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftName.trim()) return;
    addEnquiry({
      type: 'gift',
      name: giftName.trim(),
      details: `Gift voucher enquiry for ₹${giftAmount}`,
    });
    setGiftSent(true);
    showToast('Gift voucher enquiry saved!');
    window.open(
      buildWhatsAppUrl(`Hi HOW Cafe, I'd like to enquire about a ₹${giftAmount} gift voucher for ${giftName.trim()}.`),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="offers"
      className="py-16 sm:py-24 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-script text-2xl text-[#C4623B]">Deals &amp; Combos</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
              Offers &amp; Combos
            </h2>
            <p className="text-xs sm:text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2">
              {OFFER_OF_THE_DAY.placeholderNote}
            </p>
          </div>
          <div className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-[#14110F] text-[#F4ECE1] border border-[#B98B3E]/40 text-xs flex items-center gap-3 shrink-0">
            <Tag className="w-4 h-4 text-[#E3BFAE]" />
            <div>
              <p className="font-semibold">{OFFER_OF_THE_DAY.title}</p>
              <p className="text-[#CBBBA7] tabular-nums">
                Today&apos;s window ends in {String(timeLeft.h).padStart(2, '0')}:
                {String(timeLeft.m).padStart(2, '0')}:{String(timeLeft.s).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>

        {/* Combos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.filter((o) => o.active).map((off) => (
            <article
              key={off.id}
              className="rounded-2xl overflow-hidden bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/30 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage src={off.image} alt={off.title} className="w-full h-full" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium text-[#C4623B] dark:text-[#E3BFAE]">{off.tag}</p>
                  <h3 className="font-display text-lg font-semibold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
                    {off.title}
                  </h3>
                  <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 leading-relaxed">
                    {off.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#B98B3E]/20 flex items-center justify-between gap-2">
                  <div className="tabular-nums">
                    <span className="text-xs line-through text-[#5B5046]/70 dark:text-[#CBBBA7]/60 mr-1.5">
                      {formatRs(off.regularPrice)}
                    </span>
                    <span className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                      {formatRs(off.comboPrice)}*
                    </span>
                  </div>
                  <button
                    onClick={(e) => addComboToCart(off.items, e)}
                    className="px-3 py-1.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add items
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7] mt-3">
          *Combo prices are placeholder bundles—individual items are added to your cart at regular menu prices. {OFFER_OF_THE_DAY.window}.
        </p>

        {/* Loyalty Stamp Card & Gift Voucher */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#14110F] text-[#F4ECE1] border border-[#B98B3E]/40 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-script text-2xl text-[#E3BFAE]">Loyalty Card Preview</p>
                <h3 className="font-display text-2xl font-bold mt-0.5">Sip, Stamp, Smile</h3>
                <p className="text-xs text-[#CBBBA7] mt-1">
                  Collect 8 stamps on cafe visits for a surprise beverage treat (preview card).
                </p>
              </div>
              <span className="text-sm font-semibold text-[#CFA355] tabular-nums shrink-0">
                {loyaltyStamps}/8
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 my-6">
              {Array.from({ length: 8 }).map((_, idx) => {
                const filled = idx < loyaltyStamps;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLoyaltyStamps(idx + 1 === loyaltyStamps ? idx : idx + 1)}
                    aria-label={`Toggle stamp ${idx + 1}`}
                    className={`aspect-square rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      filled
                        ? 'bg-[#C4623B] border-[#CFA355] text-[#FAF5EE]'
                        : 'border-[#B98B3E]/35 text-[#CBBBA7]/40 hover:border-[#B98B3E]'
                    }`}
                  >
                    <Coffee className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#CBBBA7]">
              Local preview stored on this device. Each WhatsApp order placed adds a preview stamp.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/35 p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-2">
              <Gift className="w-5 h-5 text-[#C4623B]" />
              <h3 className="font-display text-2xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                Gift Vouchers
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5B5046] dark:text-[#CBBBA7] mb-5">
              Treat a friend, student, or family member to coffee and snacks at {siteConfig.brandName}.
            </p>
            <form onSubmit={handleGiftEnquiry} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={giftName}
                  onChange={(e) => setGiftName(e.target.value)}
                  placeholder="Recipient or your name"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                />
                <select
                  value={giftAmount}
                  onChange={(e) => setGiftAmount(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                >
                  <option value="300">₹300 Voucher</option>
                  <option value="500">₹500 Voucher</option>
                  <option value="1000">₹1000 Voucher</option>
                  <option value="1500">₹1500 Voucher</option>
                </select>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                {giftSent ? 'Enquiry Sent — Send Again' : 'Enquire on WhatsApp'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
