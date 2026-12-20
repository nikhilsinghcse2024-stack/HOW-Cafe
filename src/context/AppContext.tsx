import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { INITIAL_MENU_ITEMS } from '../data/menu';
import { INITIAL_OFFERS } from '../data/content';
import { getCafeOpenStatus, type OpenStatus } from '../utils/hours';
import { loadJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  price: number;
  variants?: MenuVariant[];
  description: string;
  unit?: string;
  tags: string[];
  isSpicy: boolean;
  isVeg: boolean;
}

export interface CartItem {
  key: string; // itemId + variantLabel
  itemId: string;
  name: string;
  category: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  notes?: string;
  isSpicy?: boolean;
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  regularPrice: number;
  comboPrice: number;
  tag: string;
  items: string[];
  image: string;
  active: boolean;
}

export interface SavedOrder {
  id: string;
  createdAt: string;
  orderType: 'dine-in' | 'drive-through' | 'delivery';
  customerName: string;
  phone: string;
  address?: string;
  vehicleDetails?: string;
  pickupSlot: string;
  instructions?: string;
  items: CartItem[];
  total: number;
  status?: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
}

export interface SavedReservation {
  id: string;
  createdAt: string;
  date: string;
  slot: string;
  guests: number;
  occasion: string;
  name: string;
  phone: string;
  notes?: string;
  status?: 'requested' | 'confirmed' | 'seated' | 'cancelled';
}

export interface SavedEnquiry {
  id: string;
  createdAt: string;
  type: 'event' | 'contact' | 'gift' | 'newsletter';
  name: string;
  phone?: string;
  email?: string;
  details: string;
  date?: string;
  guests?: number;
  status?: 'open' | 'handled';
}

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'info' | 'error';
}

export interface PopBurst {
  id: number;
  text: string;
  x: number;
  y: number;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'menu' }
  | { page: 'admin' }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'refund' }
  | { page: 'journal'; slug: string }
  | { page: '404' };

interface AppContextValue {
  route: AppRoute;
  navigate: (path: string) => void;
  scrollToSection: (sectionId: string) => void;

  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: 'en' | 'hi';
  toggleLanguage: () => void;

  openStatus: OpenStatus;

  menuItems: MenuItem[];
  setMenuItems: (items: MenuItem[]) => void;
  resetMenu: () => void;

  offers: OfferItem[];
  setOffers: (items: OfferItem[]) => void;

  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: MenuItem, opts?: { variantLabel?: string; unitPrice?: number; quantity?: number; notes?: string; event?: React.MouseEvent }) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  reorderOrder: (order: SavedOrder) => void;

  favourites: string[];
  toggleFavourite: (itemId: string) => void;

  orders: SavedOrder[];
  setOrders: React.Dispatch<React.SetStateAction<SavedOrder[]>>;
  addOrder: (order: Omit<SavedOrder, 'id' | 'createdAt'>) => SavedOrder;

  reservations: SavedReservation[];
  setReservations: React.Dispatch<React.SetStateAction<SavedReservation[]>>;
  addReservation: (res: Omit<SavedReservation, 'id' | 'createdAt'>) => SavedReservation;

  enquiries: SavedEnquiry[];
  setEnquiries: React.Dispatch<React.SetStateAction<SavedEnquiry[]>>;
  addEnquiry: (enq: Omit<SavedEnquiry, 'id' | 'createdAt'>) => SavedEnquiry;

  newsletterEmails: string[];
  setNewsletterEmails: React.Dispatch<React.SetStateAction<string[]>>;
  addNewsletterEmail: (email: string) => void;

  loyaltyStamps: number;
  setLoyaltyStamps: (n: number) => void;

  // UI modals & cross-section controls
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  selectedItem: MenuItem | null;
  setSelectedItem: (item: MenuItem | null) => void;
  activeMenuCategories: string[] | null;
  setActiveMenuCategories: (cats: string[] | null) => void;
  preferredOrderType: 'dine-in' | 'drive-through' | 'delivery';
  setPreferredOrderType: (t: 'dine-in' | 'drive-through' | 'delivery') => void;

  toasts: ToastMessage[];
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
  pops: PopBurst[];
}

const AppContext = createContext<AppContextValue | null>(null);

function parseRouteFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '') return { page: 'home' };
  if (path === '/menu') return { page: 'menu' };
  if (path === '/admin') return { page: 'admin' };
  if (path === '/privacy' || path === '/privacy-policy') return { page: 'privacy' };
  if (path === '/terms' || path === '/terms-of-service') return { page: 'terms' };
  if (path === '/refund' || path === '/refund-policy') return { page: 'refund' };
  if (path.startsWith('/journal/')) {
    const slug = path.replace('/journal/', '');
    return { page: 'journal', slug };
  }
  const knownSections = ['/order', '/reserve', '/offers', '/gallery', '/events', '/reviews', '/contact', '/journal'];
  if (knownSections.includes(path)) return { page: 'home' };
  return { page: '404' };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadJSON<'light' | 'dark'>(STORAGE_KEYS.theme, 'light'));
  const [language, setLanguage] = useState<'en' | 'hi'>(() => loadJSON<'en' | 'hi'>(STORAGE_KEYS.language, 'en'));
  const [openStatus, setOpenStatus] = useState<OpenStatus>(() => getCafeOpenStatus());

  const [menuItems, setMenuItemsState] = useState<MenuItem[]>(() =>
    loadJSON<MenuItem[]>(STORAGE_KEYS.menu, INITIAL_MENU_ITEMS as MenuItem[])
  );
  const [offers, setOffersState] = useState<OfferItem[]>(() =>
    loadJSON<OfferItem[]>(STORAGE_KEYS.offers, INITIAL_OFFERS as OfferItem[])
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadJSON<CartItem[]>(STORAGE_KEYS.cart, []));
  const [favourites, setFavourites] = useState<string[]>(() => loadJSON<string[]>(STORAGE_KEYS.favourites, []));
  const [orders, setOrders] = useState<SavedOrder[]>(() => loadJSON<SavedOrder[]>(STORAGE_KEYS.orders, []));
  const [reservations, setReservations] = useState<SavedReservation[]>(() =>
    loadJSON<SavedReservation[]>(STORAGE_KEYS.reservations, [])
  );
  const [enquiries, setEnquiries] = useState<SavedEnquiry[]>(() =>
    loadJSON<SavedEnquiry[]>(STORAGE_KEYS.enquiries, [])
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.newsletter, [])
  );
  const [loyaltyStamps, setLoyaltyStampsState] = useState<number>(() =>
    loadJSON<number>(STORAGE_KEYS.loyaltyStamps, 3)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [activeMenuCategories, setActiveMenuCategories] = useState<string[] | null>(null);
  const [preferredOrderType, setPreferredOrderType] = useState<'dine-in' | 'drive-through' | 'delivery'>('drive-through');

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [pops, setPops] = useState<PopBurst[]>([]);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveJSON(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.language, language);
  }, [language]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.favourites, favourites);
  }, [favourites]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.reservations, reservations);
  }, [reservations]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.enquiries, enquiries);
  }, [enquiries]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.newsletter, newsletterEmails);
  }, [newsletterEmails]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.loyaltyStamps, loyaltyStamps);
  }, [loyaltyStamps]);

  // Update live Asia/Kolkata open status every 30s
  useEffect(() => {
    const tick = () => setOpenStatus(getCafeOpenStatus());
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Listen to browser back/forward
  useEffect(() => {
    const onPop = () => setRoute(parseRouteFromLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const showToast = useCallback((text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const triggerPop = useCallback((text: string, event?: React.MouseEvent) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const x = event ? event.clientX : window.innerWidth - 96;
    const y = event ? event.clientY : 84;
    setPops((prev) => [...prev, { id, text, x, y }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 900);
  }, []);

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, '', path);
    setRoute(parseRouteFromLocation());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'menu') {
      navigate('/menu');
      return;
    }
    const doScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        const offset = window.innerWidth < 640 ? 78 : 96;
        const y = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };
    if (route.page !== 'home') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setRoute({ page: 'home' });
      window.setTimeout(doScroll, 80);
    } else {
      doScroll();
    }
  }, [route.page, navigate]);

  const setMenuItems = useCallback((items: MenuItem[]) => {
    setMenuItemsState(items);
    saveJSON(STORAGE_KEYS.menu, items);
  }, []);

  const resetMenu = useCallback(() => {
    setMenuItemsState(INITIAL_MENU_ITEMS as MenuItem[]);
    saveJSON(STORAGE_KEYS.menu, INITIAL_MENU_ITEMS);
    showToast('Menu reset to default items', 'info');
  }, [showToast]);

  const setOffers = useCallback((items: OfferItem[]) => {
    setOffersState(items);
    saveJSON(STORAGE_KEYS.offers, items);
  }, []);

  const addToCart = useCallback(
    (
      item: MenuItem,
      opts?: { variantLabel?: string; unitPrice?: number; quantity?: number; notes?: string; event?: React.MouseEvent }
    ) => {
      const qty = opts?.quantity ?? 1;
      const defaultVariant = item.variants?.[0];
      const variantLabel = opts?.variantLabel ?? defaultVariant?.label;
      const unitPrice = opts?.unitPrice ?? defaultVariant?.price ?? item.price;
      const notes = opts?.notes?.trim() || undefined;
      const key = `${item.id}::${variantLabel || 'std'}::${notes || ''}`;

      setCart((prev) => {
        const existing = prev.find((c) => c.key === key);
        if (existing) {
          return prev.map((c) => (c.key === key ? { ...c, quantity: c.quantity + qty } : c));
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            name: item.name,
            category: item.category,
            variantLabel,
            unitPrice,
            quantity: qty,
            notes,
            isSpicy: item.isSpicy,
          },
        ];
      });
      triggerPop(`+${qty}`, opts?.event);
      showToast(`Added ${item.name}${variantLabel ? ` (${variantLabel})` : ''} to order`);
    },
    [showToast, triggerPop]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const reorderOrder = useCallback(
    (order: SavedOrder) => {
      setCart(order.items);
      setPreferredOrderType(order.orderType);
      setIsCartOpen(true);
      showToast('Previous order loaded into cart');
    },
    [showToast]
  );

  const toggleFavourite = useCallback(
    (itemId: string) => {
      setFavourites((prev) => {
        const exists = prev.includes(itemId);
        showToast(exists ? 'Removed from favourites' : 'Saved to favourites', 'info');
        return exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      });
    },
    [showToast]
  );

  const addOrder = useCallback((order: Omit<SavedOrder, 'id' | 'createdAt'>): SavedOrder => {
    const newOrder: SavedOrder = {
      ...order,
      id: `HOW-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLoyaltyStampsState((s) => Math.min(8, s + 1));
    return newOrder;
  }, []);

  const addReservation = useCallback((res: Omit<SavedReservation, 'id' | 'createdAt'>): SavedReservation => {
    const newRes: SavedReservation = {
      ...res,
      id: `RES-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: 'requested',
    };
    setReservations((prev) => [newRes, ...prev]);
    return newRes;
  }, []);

  const addEnquiry = useCallback((enq: Omit<SavedEnquiry, 'id' | 'createdAt'>): SavedEnquiry => {
    const newEnq: SavedEnquiry = {
      ...enq,
      id: `ENQ-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: 'open',
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    return newEnq;
  }, []);

  const addNewsletterEmail = useCallback((email: string) => {
    setNewsletterEmails((prev) => (prev.includes(email) ? prev : [email, ...prev]));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, c) => sum + c.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0), [cart]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')), []);
  const toggleLanguage = useCallback(() => setLanguage((l) => (l === 'en' ? 'hi' : 'en')), []);

  const value: AppContextValue = {
    route,
    navigate,
    scrollToSection,
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    openStatus,
    menuItems,
    setMenuItems,
    resetMenu,
    offers,
    setOffers,
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    reorderOrder,
    favourites,
    toggleFavourite,
    orders,
    setOrders,
    addOrder,
    reservations,
    setReservations,
    addReservation,
    enquiries,
    setEnquiries,
    addEnquiry,
    newsletterEmails,
    setNewsletterEmails,
    addNewsletterEmail,
    loyaltyStamps,
    setLoyaltyStamps: setLoyaltyStampsState,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    selectedItem,
    setSelectedItem,
    activeMenuCategories,
    setActiveMenuCategories,
    preferredOrderType,
    setPreferredOrderType,
    toasts,
    showToast,
    pops,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
