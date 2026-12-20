import { siteConfig } from '../data/siteConfig';

export interface OpenStatus {
  isOpen: boolean;
  isClosingSoon: boolean;
  labelEn: string;
  labelHi: string;
  todayKey: DayKey;
  todayDisplay: string;
}

export type DayKey =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

const DAY_KEYS: DayKey[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export const ORDERED_DAY_KEYS: DayKey[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export function getKolkataNow(): {
  dayKey: DayKey;
  minutesSinceMidnight: number;
  dateISO: string;
  year: number;
  month: number;
  day: number;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: siteConfig.hours.timezone || 'Asia/Kolkata',
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date());
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') map[part.type] = part.value;
  }

  const weekdayStr = (map.weekday || 'monday').toLowerCase() as DayKey;
  const dayKey = DAY_KEYS.includes(weekdayStr) ? weekdayStr : 'monday';
  let hour = parseInt(map.hour || '0', 10);
  if (hour === 24) hour = 0;
  const minute = parseInt(map.minute || '0', 10);
  const year = parseInt(map.year || '2026', 10);
  const month = parseInt(map.month || '1', 10);
  const day = parseInt(map.day || '1', 10);
  const dateISO = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    dayKey,
    minutesSinceMidnight: hour * 60 + minute,
    dateISO,
    year,
    month,
    day,
  };
}

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  return h * 60 + (m || 0);
}

export function formatMinutes12h(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${period}` : `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatMinutesSlot(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getCafeOpenStatus(): OpenStatus {
  const now = getKolkataNow();
  const schedule = siteConfig.hours.schedule[now.dayKey];

  if (schedule.closed) {
    return {
      isOpen: false,
      isClosingSoon: false,
      labelEn: 'Closed today - opens at 11 AM',
      labelHi: 'आज बंद है - सुबह 11 बजे खुलेगा',
      todayKey: now.dayKey,
      todayDisplay: 'Closed',
    };
  }

  const openMin = parseTimeToMinutes(schedule.open);
  const closeMin = parseTimeToMinutes(schedule.close);
  const isOpen = now.minutesSinceMidnight >= openMin && now.minutesSinceMidnight < closeMin;
  const isClosingSoon = isOpen && closeMin - now.minutesSinceMidnight <= 30;

  if (isClosingSoon) {
    return {
      isOpen: true,
      isClosingSoon: true,
      labelEn: `Closing soon - closes at ${formatMinutes12h(closeMin)}`,
      labelHi: `जल्द बंद होगा - ${formatMinutes12h(closeMin)} बजे तक`,
      todayKey: now.dayKey,
      todayDisplay: schedule.display,
    };
  }

  if (isOpen) {
    return {
      isOpen: true,
      isClosingSoon: false,
      labelEn: `Open now - closes at ${formatMinutes12h(closeMin)}`,
      labelHi: `अभी खुला है - रात ${formatMinutes12h(closeMin).replace(' PM', '')} बजे तक`,
      todayKey: now.dayKey,
      todayDisplay: schedule.display,
    };
  }

  return {
    isOpen: false,
    isClosingSoon: false,
    labelEn: `Closed - opens at ${formatMinutes12h(openMin)}`,
    labelHi: `अभी बंद है - सुबह ${formatMinutes12h(openMin).replace(' AM', '')} बजे खुलेगा`,
    todayKey: now.dayKey,
    todayDisplay: schedule.display,
  };
}

export interface TimeSlot {
  value: string;
  label: string;
  minutes: number;
  disabled: boolean;
}

export function getTimeSlotsForDate(dateISO: string): TimeSlot[] {
  const now = getKolkataNow();
  const isToday = dateISO === now.dateISO;
  const slots: TimeSlot[] = [];

  // 11:00 AM (660) to 9:30 PM (1290) in 30-minute steps
  for (let m = 11 * 60; m <= 21 * 60 + 30; m += 30) {
    const label = formatMinutesSlot(m);
    const disabled = isToday && m <= now.minutesSinceMidnight;
    slots.push({
      value: label,
      label,
      minutes: m,
      disabled,
    });
  }
  return slots;
}

export function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message || siteConfig.contact.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  dateISO: string;
  slotLabel: string;
  details: string;
}): string {
  const [matchH, matchM, period] = (() => {
    const m = params.slotLabel.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!m) return [19, 0, 'PM'];
    return [parseInt(m[1], 10), parseInt(m[2], 10), m[3].toUpperCase()];
  })();

  let hour24 = matchH % 12;
  if (period === 'PM') hour24 += 12;
  const ymd = params.dateISO.replace(/-/g, '');
  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${ymd}T${pad(hour24)}${pad(matchM)}00`;
  const endHour = hour24 + 1;
  const end = `${ymd}T${pad(endHour)}${pad(matchM)}00`;

  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${start}/${end}`,
    details: params.details,
    location: siteConfig.contact.fullAddress,
    ctz: siteConfig.hours.timezone || 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function formatRs(amount: number): string {
  return `₹${Math.round(amount)}`;
}
