import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Users, CheckCircle2, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useApp, type SavedReservation } from '../context/AppContext';
import {
  buildGoogleCalendarUrl,
  buildWhatsAppUrl,
  getKolkataNow,
  getTimeSlotsForDate,
} from '../utils/hours';

const OCCASIONS = ['Birthday', 'Anniversary', 'Date', 'Friends', 'Study/Work', 'Other'];

export const ReserveSection: React.FC = () => {
  const { addReservation, showToast } = useApp();
  const todayISO = useMemo(() => getKolkataNow().dateISO, []);

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(todayISO);
  const [slot, setSlot] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Friends');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);

  const slots = useMemo(() => getTimeSlotsForDate(date), [date]);

  const handleConfirm = (e: React.FormEvent) => {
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
    const saved = addReservation({
      date,
      slot,
      guests,
      occasion,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
    });
    setConfirmed(saved);
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 }, colors: ['#C4623B', '#B98B3E', '#4F5D3A', '#F4ECE1'] });
    } catch {
      // ignore
    }
    showToast(`Table reservation ${saved.id} saved!`);
  };

  const resetForm = () => {
    setConfirmed(null);
    setStep(1);
    setSlot('');
    setNotes('');
  };

  return (
    <section id="reserve" className="py-16 sm:py-24 bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-script text-2xl text-[#C4623B]">Book Your Corner</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
            Reserve a Table
          </h2>
          <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2">
            {siteConfig.seatingNote} Slots available daily from 11:00 AM to 9:30 PM.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 p-6 sm:p-8">
          {confirmed ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#4F5D3A]/15 text-[#4F5D3A] dark:text-[#9CB37B] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#C4623B] tabular-nums">{confirmed.id}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1] mt-1">
                  Reservation Requested!
                </h3>
                <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-2 max-w-md mx-auto">
                  {confirmed.guests} guests on <strong>{confirmed.date}</strong> at{' '}
                  <strong>{confirmed.slot}</strong> ({confirmed.occasion}). Send the WhatsApp message
                  below so our team confirms your table.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hi HOW Cafe, please confirm my table reservation (${confirmed.id}):\nDate: ${confirmed.date}\nTime: ${confirmed.slot}\nGuests: ${confirmed.guests}\nOccasion: ${confirmed.occasion}\nName: ${confirmed.name}\nPhone: ${confirmed.phone}${confirmed.notes ? `\nNotes: ${confirmed.notes}` : ''}`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#2E7D32] text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Confirm on WhatsApp
                </a>
                <a
                  href={buildGoogleCalendarUrl({
                    title: `Table at HOW Cafe (${confirmed.guests} guests)`,
                    dateISO: confirmed.date,
                    slotLabel: confirmed.slot,
                    details: `Reservation ${confirmed.id} · Occasion: ${confirmed.occasion} · ${siteConfig.contact.phoneDisplay}`,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full border border-[#B98B3E]/60 text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1] inline-flex items-center gap-2 hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E]"
                >
                  <Calendar className="w-4 h-4 text-[#C4623B]" /> Add to Google Calendar
                </a>
              </div>

              <button
                onClick={resetForm}
                className="text-xs text-[#5B5046] dark:text-[#CBBBA7] underline cursor-pointer pt-2"
              >
                Make another reservation
              </button>
            </div>
          ) : (
            <>
              {/* Step Indicator */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#B98B3E]/20 text-[11px] sm:text-xs font-medium overflow-x-auto no-scrollbar">
                {['1. Date', '2. Time', '3. Guests', '4. Event', '5. Info'].map((label, i) => {
                  const s = i + 1;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => s < step && setStep(s)}
                      className={`whitespace-nowrap shrink-0 ${
                        s === step
                          ? 'text-[#C4623B] font-semibold'
                          : s < step
                          ? 'text-[#4F5D3A] dark:text-[#9CB37B] cursor-pointer'
                          : 'text-[#5B5046]/60 dark:text-[#CBBBA7]/50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <label className="font-display text-xl font-semibold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#C4623B]" /> Select your date
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={todayISO}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setSlot('');
                    }}
                    className="w-full sm:w-72 px-4 py-3 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/40 text-sm"
                  />
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      Choose Time Slot <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#C4623B]" /> Pick a time slot ({date})
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                    {slots.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        disabled={s.disabled}
                        onClick={() => setSlot(s.value)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium border tabular-nums transition-colors ${
                          s.disabled
                            ? 'opacity-35 cursor-not-allowed border-[#B98B3E]/15 line-through'
                            : slot === s.value
                            ? 'bg-[#C4623B] text-[#FAF5EE] border-[#C4623B] cursor-pointer'
                            : 'bg-[#F4ECE1] dark:bg-[#14110F] border-[#B98B3E]/30 hover:border-[#C4623B] cursor-pointer'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2.5 rounded-full border border-[#B98B3E]/40 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={!slot}
                      onClick={() => setStep(3)}
                      className="px-6 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer"
                    >
                      Next: Guests <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#C4623B]" /> How many guests?
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setGuests(n)}
                        className={`w-12 h-12 rounded-xl border text-sm font-semibold tabular-nums cursor-pointer transition-colors ${
                          guests === n
                            ? 'bg-[#C4623B] text-[#FAF5EE] border-[#C4623B]'
                            : 'bg-[#F4ECE1] dark:bg-[#14110F] border-[#B98B3E]/30 hover:border-[#C4623B]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2.5 rounded-full border border-[#B98B3E]/40 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-6 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      Next: Occasion <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold">What&apos;s the occasion?</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {OCCASIONS.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setOccasion(occ)}
                        className={`p-3 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                          occasion === occ
                            ? 'bg-[#C4623B] text-[#FAF5EE] border-[#C4623B]'
                            : 'bg-[#F4ECE1] dark:bg-[#14110F] border-[#B98B3E]/30 hover:border-[#C4623B]'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-4 py-2.5 rounded-full border border-[#B98B3E]/40 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="px-6 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      Next: Your Details <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 5 && (
                <form onSubmit={handleConfirm} className="space-y-4">
                  <div className="p-3 rounded-xl bg-[#EDE2D3] dark:bg-[#14110F] text-xs text-[#5B5046] dark:text-[#CBBBA7] flex flex-wrap gap-x-3 gap-y-1">
                    <span><strong>Date:</strong> {date}</span>
                    <span>·</span>
                    <span><strong>Time:</strong> {slot}</span>
                    <span>·</span>
                    <span><strong>Guests:</strong> {guests}</span>
                    <span>·</span>
                    <span><strong>Occasion:</strong> {occasion}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1.5">Notes (optional)</label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Cake request, corner preference, etc."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    />
                  </div>
                  {error && <p className="text-xs font-medium text-[#A52E22] dark:text-[#F29C94]">{error}</p>}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-4 py-2.5 rounded-full border border-[#B98B3E]/40 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold cursor-pointer"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
