import React, { useState } from 'react';
import { PartyPopper, Check, MessageCircle } from 'lucide-react';
import { EVENT_PACKAGES } from '../data/content';
import { useApp } from '../context/AppContext';
import { buildWhatsAppUrl } from '../utils/hours';

export const EventsSection: React.FC = () => {
  const { addEnquiry, showToast } = useApp();
  const [selectedPkg, setSelectedPkg] = useState(EVENT_PACKAGES[0].name);
  const [partySize, setPartySize] = useState(8);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [cakeDecor, setCakeDecor] = useState('Decoration & cake enquiry');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    addEnquiry({
      type: 'event',
      name: name.trim(),
      phone: phone.trim(),
      date: date || undefined,
      guests: partySize,
      details: `${selectedPkg} · ${cakeDecor}${notes ? ` · ${notes}` : ''}`,
    });

    const msg = `Hi HOW Cafe, I'd like to enquire about a celebration / event:\nPackage: ${selectedPkg}\nGuests: ${partySize}\nDate: ${date || 'Flexible'}\nSetup: ${cakeDecor}\nName: ${name.trim()}\nPhone: ${phone.trim()}${notes ? `\nNotes: ${notes.trim()}` : ''}`;
    setSubmitted(true);
    showToast('Event enquiry saved — opening WhatsApp!');
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="events" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-script text-2xl text-[#C4623B]">Celebrate With Us</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
            Birthdays, Parties &amp; Events
          </h2>
          <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 leading-relaxed">
            Small, warm, and budget-friendly gatherings for birthdays, kitty parties, friends&apos;
            reunions, and small team catch-ups. Packages below are placeholder guides—tell us your plan
            for a custom quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {EVENT_PACKAGES.map((pkg) => {
            const active = selectedPkg === pkg.name;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPkg(pkg.name)}
                className={`rounded-2xl p-6 border cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#FAF5EE] dark:bg-[#231D19] border-[#C4623B]'
                    : 'bg-[#FAF5EE]/75 dark:bg-[#1D1815] border-[#B98B3E]/30 hover:border-[#B98B3E]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <PartyPopper className="w-5 h-5 text-[#C4623B]" />
                  <span className="text-xs font-medium text-[#B98B3E]">{pkg.guestsRange}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                  {pkg.name}
                </h3>
                <p className="text-xs text-[#C4623B] dark:text-[#E3BFAE] mt-1 font-medium">
                  {pkg.pricePlaceholder}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                  {pkg.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#4F5D3A] dark:text-[#9CB37B] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#EDE2D3] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-6 sm:p-8 max-w-3xl"
        >
          <h3 className="font-display text-2xl font-semibold text-[#1E1915] dark:text-[#F4ECE1] mb-4">
            Send Party &amp; Cake Enquiry
          </h3>

          <div className="mb-4">
            <label className="text-xs font-semibold block mb-2">
              Estimated party size: <span className="text-[#C4623B] tabular-nums">{partySize} guests</span>
            </label>
            <input
              type="range"
              min={4}
              max={20}
              value={partySize}
              onChange={(e) => setPartySize(parseInt(e.target.value, 10))}
              className="w-full accent-[#C4623B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name *"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number *"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
            />
            <select
              value={cakeDecor}
              onChange={(e) => setCakeDecor(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
            >
              <option>Decoration &amp; cake enquiry</option>
              <option>Simple table decor only</option>
              <option>Food &amp; drinks table booking only</option>
              <option>Bringing our own cake</option>
            </select>
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Preferred menu items, budget, or theme notes"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm mb-4"
          />

          {error && <p className="text-xs font-medium text-[#A52E22] dark:text-[#F29C94] mb-3">{error}</p>}

          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            {submitted ? 'Enquiry Sent — Send Again' : 'Send Enquiry on WhatsApp'}
          </button>
        </form>
      </div>
    </section>
  );
};
