export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const STORAGE_KEYS = {
  cart: 'howcafe_cart_v1',
  favourites: 'howcafe_favourites_v1',
  orders: 'howcafe_orders_v1',
  reservations: 'howcafe_reservations_v1',
  enquiries: 'howcafe_enquiries_v1',
  menu: 'howcafe_menu_v1',
  offers: 'howcafe_offers_v1',
  newsletter: 'howcafe_newsletter_v1',
  theme: 'howcafe_theme_v1',
  language: 'howcafe_lang_v1',
  loyaltyStamps: 'howcafe_loyalty_v1',
};
