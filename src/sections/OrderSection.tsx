import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Car,
  Utensils,
  Package,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useApp } from '../context/AppContext';
import {
  buildWhatsAppUrl,
  formatRs,
  getKolkataNow,
  getTimeSlotsForDate,
} from '../utils/hours';
import { VegMark } from '../components/VegMark';

export const OrderSection: React.FC = () => {
  const {
    cart,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    preferredOrderType,
    setPreferredOrderType,
    addOrder,
    orders,
    reorderOrder,
    scrollToSection,
    showToast,
  } = useApp();

  const todayISO = useMemo(() => getKolkataNow().dateISO, []);
  const slots = useMemo(() => getTimeSlotsForDate(todayISO), [todayISO]);
  const firstAvailableSlot = slots.find((s) => !s.disabled)?.value || 'ASAP (next available)';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [pickupSlot, setPickupSlot] = useState(firstAvailableSlot);
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [lastWaUrl, setLastWaUrl] = useState('');

  useEffect(() => {
    setPickupSlot((prev) => {
      if (slots.some((s) => s.value === prev && !s.disabled)) return prev;
      return firstAvailableSlot;
    });
  }, [slots, firstAvailableSlot]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Please add at least one item from the menu first.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (preferredOrderType === 'delivery' && address.trim().length < 8) {
      setError('Please enter your delivery address in Kamla Nagar / Agra.');
      return;
    }

    const saved = addOrder({
      orderType: preferredOrderType,
      customerName: name.trim(),
      phone: phone.trim(),
      address: preferredOrderType === 'delivery' ? address.trim() : undefined,
      vehicleDetails: preferredOrderType === 'drive-through' ? vehicle.trim() || undefined : undefined,
      pickupSlot,
      instructions: instructions.trim() || undefined,
      items: [...cart],
      total: cartTotal,
    });

    const typeLabel =
      preferredOrderType === 'dine-in'
        ? 'Dine-in Pickup'
        : preferredOrderType === 'drive-through'
        ? 'Drive-through Pickup'
        : 'No-contact Delivery';

    const lines = [
      `Hi HOW Cafe! I'd like to place an order (${saved.id}):`,
      `Type: ${typeLabel}`,
      `Time Slot: ${pickupSlot}`,
      '',
      'Items:',
      ...cart.map(
        (c) =>
          `• ${c.quantity} × ${c.name}${c.variantLabel ? ` (${c.variantLabel})` : ''} — ${formatRs(
            c.unitPrice * c.quantity
          )}${c.notes ? ` [${c.notes}]` : ''}`
      ),
      '',
      `Total: ${formatRs(cartTotal)} (${siteConfig.taxInclusive ? 'Inclusive of taxes' : 'Prices as per menu'})`,
      `Payment: Pay at pickup/delivery`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (preferredOrderType === 'delivery') lines.push(`Address: ${address.trim()}`);
    if (preferredOrderType === 'drive-through' && vehicle.trim()) lines.push(`Vehicle: ${vehicle.trim()}`);
    if (instructions.trim()) lines.push(`Notes: ${instructions.trim()}`);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setLastWaUrl(url);
    setConfirmedId(saved.id);
    clearCart();

    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 }, colors: ['#C4623B', '#B98B3E', '#4F5D3A', '#F4ECE1'] });
    } catch {
      // ignore confetti errors
    }

    showToast(`Order ${saved.id} ready — send on WhatsApp to confirm!`);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const hasExternalOrder =
    Boolean(siteConfig.orderLinks.orderOnlineUrl) ||
    Boolean(siteConfig.orderLinks.zomatoUrl) ||
    Boolean(siteConfig.orderLinks.swiggyUrl);

  return (
    <section
      id="order"
      className="py-16 sm:py-24 bg-[#EDE2D3] dark:bg-[#1B1613] border-y border-[#B98B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-script text-2xl text-[#C4623B]">Direct WhatsApp Ordering</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
            Order Online / Takeaway
          </h2>
          <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 leading-relaxed">
            No online payment gateway required—simply review your bag and send your order directly to
            HOW Cafe on WhatsApp. <strong className="text-[#1E1915] dark:text-[#F4ECE1]">Pay at pickup/delivery.</strong>
          </p>
        </div>

        {/* External Zomato / Swiggy buttons if configured */}
        {hasExternalOrder && (
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {siteConfig.orderLinks.orderOnlineUrl && (
              <a
                href={siteConfig.orderLinks.orderOnlineUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#14110F] text-[#F4ECE1] text-xs font-medium inline-flex items-center gap-1.5"
              >
                Order Online <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {siteConfig.orderLinks.zomatoUrl && (
              <a
                href={siteConfig.orderLinks.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#CB202D] text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                Order on Zomato <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {siteConfig.orderLinks.swiggyUrl && (
              <a
                href={siteConfig.orderLinks.swiggyUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#FC8019] text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                Order on Swiggy <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Checkout Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/30 p-5 sm:p-8 space-y-6"
          >
            {confirmedId && (
              <div className="p-4 rounded-xl bg-[#4F5D3A]/15 border border-[#4F5D3A]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#4F5D3A] dark:text-[#9CB37B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1]">
                      Order {confirmedId} saved!
                    </p>
                    <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                      If WhatsApp did not open automatically, click the button to send it.
                    </p>
                  </div>
                </div>
                <a
                  href={lastWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-[#2E7D32] text-white text-xs font-medium inline-flex items-center gap-1.5 shrink-0 justify-center"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Open WhatsApp
                </a>
              </div>
            )}

            {/* Order Type */}
            <div>
              <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-2.5">
                Choose order type
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {[
                  { id: 'drive-through' as const, label: 'Drive-thru', icon: Car },
                  { id: 'dine-in' as const, label: 'Pickup', icon: Utensils },
                  { id: 'delivery' as const, label: 'Delivery', icon: Package },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPreferredOrderType(opt.id)}
                    className={`py-2.5 px-2 sm:p-3 rounded-xl border text-xs sm:text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-colors cursor-pointer ${
                      preferredOrderType === opt.id
                        ? 'bg-[#C4623B] text-[#FAF5EE] border-[#C4623B]'
                        : 'bg-[#F4ECE1] dark:bg-[#14110F] border-[#B98B3E]/30 text-[#1E1915] dark:text-[#F4ECE1] hover:border-[#C4623B]'
                    }`}
                  >
                    <opt.icon className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                />
              </div>
            </div>

            {preferredOrderType === 'delivery' && (
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/flat no., street, landmark in Kamla Nagar / Agra"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                />
              </div>
            )}

            {preferredOrderType === 'drive-through' && (
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Vehicle Details (optional)
                </label>
                <input
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. White Swift / UP80 AB 1234"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Preferred {preferredOrderType === 'delivery' ? 'Delivery' : 'Pickup'} Slot
                </label>
                <select
                  value={pickupSlot}
                  onChange={(e) => setPickupSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                >
                  <option value="ASAP (next available)">ASAP (next available)</option>
                  {slots.map((s) => (
                    <option key={s.value} value={s.value} disabled={s.disabled}>
                      {s.label} {s.disabled ? '(past)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1] block mb-1.5">
                  Special Instructions
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Extra tissues, less spicy"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm focus:outline-none focus:border-[#C4623B]"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-[#A52E22] dark:text-[#F29C94]">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Place Order via WhatsApp · {formatRs(cartTotal)}
            </button>
            <p className="text-[11px] text-center text-[#5B5046] dark:text-[#CBBBA7]">
              Pay at pickup/delivery (UPI, Card, or Cash). {siteConfig.avgPrepNote}
            </p>
          </form>

          {/* Right: Summary & Past Orders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/30 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#B98B3E]/20">
                <h3 className="font-display text-xl font-semibold text-[#1E1915] dark:text-[#F4ECE1]">
                  Order Summary
                </h3>
                <button
                  type="button"
                  onClick={() => scrollToSection('menu')}
                  className="text-xs font-medium text-[#C4623B] hover:underline cursor-pointer"
                >
                  + Add items
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7]">
                    No items in your bag yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToSection('menu')}
                    className="mt-3 px-4 py-2 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-medium cursor-pointer"
                  >
                    Choose from Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm py-2 border-b border-[#B98B3E]/10 last:border-none">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <VegMark size="sm" />
                          <span className="font-medium text-[#1E1915] dark:text-[#F4ECE1] leading-snug">
                            {item.name}
                          </span>
                        </div>
                        {item.variantLabel && (
                          <p className="text-[11px] text-[#C4623B] pl-5">{item.variantLabel}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-2 pl-5 sm:pl-0 shrink-0">
                        <div className="flex items-center border border-[#B98B3E]/40 rounded-full">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, -1)}
                            className="w-7 h-7 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, 1)}
                            className="w-7 h-7 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="min-w-[46px] text-right font-semibold tabular-nums text-xs">
                            {formatRs(item.unitPrice * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            className="text-[#5B5046] hover:text-[#C4623B] cursor-pointer p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 mt-2 border-t border-[#B98B3E]/25 flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Total ({siteConfig.taxInclusive ? 'incl. taxes' : 'as per menu'})
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums">
                      {formatRs(cartTotal)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {orders.length > 0 && (
              <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#231D19] border border-[#B98B3E]/25 p-5">
                <h4 className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1] mb-3">
                  Order Again (Recent Orders)
                </h4>
                <div className="space-y-2.5">
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="flex items-center justify-between gap-2 text-xs py-2 border-b border-[#B98B3E]/15 last:border-none"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#1E1915] dark:text-[#F4ECE1] truncate">
                          {ord.id} · {ord.items.length} items · {formatRs(ord.total)}
                        </p>
                        <p className="text-[#5B5046] dark:text-[#CBBBA7] truncate">
                          {ord.items.map((i) => i.name).join(', ')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => reorderOrder(ord)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#B98B3E]/40 text-[#C4623B] hover:bg-[#C4623B]/10 shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Repeat
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
