import React, { useMemo, useRef, useState } from 'react';
import {
  Lock,
  LogOut,
  Download,
  Upload,
  RotateCcw,
  ArrowLeft,
  Plus,
  Trash2,
  Search,
  Copy,
  Check,
  MessageCircle,
  UtensilsCrossed,
  Tag,
  ShoppingBag,
  Calendar,
  Mail,
  Settings,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { MENU_CATEGORIES } from '../data/menu';
import { INITIAL_OFFERS } from '../data/content';
import {
  useApp,
  type MenuItem,
  type OfferItem,
  type SavedOrder,
  type SavedReservation,
  type SavedEnquiry,
} from '../context/AppContext';
import { buildWhatsAppUrl, formatRs } from '../utils/hours';
import { VegMark } from '../components/VegMark';

type AdminTab = 'menu' | 'offers' | 'orders' | 'reservations' | 'enquiries' | 'settings';

const SESSION_KEY = 'howcafe_admin_unlocked_v1';

export const AdminPage: React.FC = () => {
  const {
    navigate,
    menuItems,
    setMenuItems,
    resetMenu,
    offers,
    setOffers,
    orders,
    setOrders,
    reservations,
    setReservations,
    enquiries,
    setEnquiries,
    newsletterEmails,
    setNewsletterEmails,
    showToast,
  } = useApp();

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<AdminTab>('menu');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Menu filters & add form
  const [menuSearch, setMenuSearch] = useState('');
  const [menuCatFilter, setMenuCatFilter] = useState('all');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState(MENU_CATEGORIES[0].id);
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSpicy, setNewSpicy] = useState(false);

  // Add offer form
  const [offTitle, setOffTitle] = useState('');
  const [offSubtitle, setOffSubtitle] = useState('');
  const [offRegular, setOffRegular] = useState('');
  const [offCombo, setOffCombo] = useState('');

  // Filters for orders & enquiries
  const [orderFilter, setOrderFilter] = useState('all');
  const [enquiryFilter, setEnquiryFilter] = useState('all');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === siteConfig.adminPassword) {
      setUnlocked(true);
      setAuthError('');
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      showToast('Admin Console unlocked');
    } else {
      setAuthError('Incorrect password. Check adminPassword in src/data/siteConfig.js.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPassword('');
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    showToast('Admin Console locked', 'info');
  };

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast('Copied to clipboard');
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      showToast('Could not copy automatically', 'error');
    }
  };

  const exportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      brand: siteConfig.brandName,
      menuItems,
      offers,
      orders,
      reservations,
      enquiries,
      newsletterEmails,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `how-cafe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported as JSON');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed.menuItems)) setMenuItems(parsed.menuItems as MenuItem[]);
        if (Array.isArray(parsed.offers)) setOffers(parsed.offers as OfferItem[]);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders as SavedOrder[]);
        if (Array.isArray(parsed.reservations)) setReservations(parsed.reservations as SavedReservation[]);
        if (Array.isArray(parsed.enquiries)) setEnquiries(parsed.enquiries as SavedEnquiry[]);
        if (Array.isArray(parsed.newsletterEmails)) setNewsletterEmails(parsed.newsletterEmails as string[]);
        showToast('Backup imported successfully');
      } catch {
        showToast('Invalid JSON backup file', 'error');
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  // Menu actions
  const filteredMenu = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (menuCatFilter !== 'all' && item.category !== menuCatFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [menuItems, menuSearch, menuCatFilter]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(newPrice);
    if (!newName.trim() || isNaN(p) || p <= 0) {
      showToast('Enter a valid item name and price', 'error');
      return;
    }
    setMenuItems([
      {
        id: `custom-${Date.now()}`,
        category: newCat,
        name: newName.trim(),
        price: Math.round(p),
        description: newDesc.trim() || 'Freshly prepared vegetarian item.',
        tags: newSpicy ? ['Spicy'] : [],
        isSpicy: newSpicy,
        isVeg: true,
      },
      ...menuItems,
    ]);
    setNewName('');
    setNewPrice('');
    setNewDesc('');
    setNewSpicy(false);
    showToast('Menu item added');
  };

  const updateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setMenuItems(menuItems.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter((i) => i.id !== id));
    showToast('Item removed', 'info');
  };

  // Offer actions
  const handleAddOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const reg = parseFloat(offRegular);
    const cmb = parseFloat(offCombo);
    if (!offTitle.trim() || isNaN(cmb) || cmb <= 0) {
      showToast('Enter offer title and valid combo price', 'error');
      return;
    }
    setOffers([
      {
        id: `off-${Date.now()}`,
        title: offTitle.trim(),
        subtitle: offSubtitle.trim() || 'Placeholder bundle — confirm details at counter',
        regularPrice: isNaN(reg) ? Math.round(cmb) : Math.round(reg),
        comboPrice: Math.round(cmb),
        tag: 'Placeholder price — confirm at counter',
        items: [],
        image: siteConfig.images.burgerFries,
        active: true,
      },
      ...offers,
    ]);
    setOffTitle('');
    setOffSubtitle('');
    setOffRegular('');
    setOffCombo('');
    showToast('Offer added');
  };

  const updateOffer = (id: string, patch: Partial<OfferItem>) => {
    setOffers(offers.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };

  const deleteOffer = (id: string) => {
    setOffers(offers.filter((o) => o.id !== id));
    showToast('Offer deleted', 'info');
  };

  const resetOffers = () => {
    setOffers(INITIAL_OFFERS as OfferItem[]);
    showToast('Offers reset to defaults', 'info');
  };

  // Derived stats
  const activeOrdersCount = orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled').length;
  const totalOrderValue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const visibleOrders = orders.filter((o) => orderFilter === 'all' || (o.status || 'pending') === orderFilter);
  const visibleEnquiries = enquiries.filter((e) => enquiryFilter === 'all' || e.type === enquiryFilter);

  const statusBadgeClass = (status?: string) => {
    switch (status) {
      case 'completed':
      case 'confirmed':
      case 'handled':
        return 'text-[#4F5D3A] dark:text-[#9CB37B] bg-[#4F5D3A]/12 border-[#4F5D3A]/35';
      case 'ready':
      case 'seated':
        return 'text-[#9B7228] dark:text-[#DFB96E] bg-[#B98B3E]/15 border-[#B98B3E]/40';
      case 'preparing':
        return 'text-[#C4623B] dark:text-[#E3BFAE] bg-[#C4623B]/12 border-[#C4623B]/35';
      case 'cancelled':
        return 'text-[#8E2F23] dark:text-[#F29C94] bg-[#8E2F23]/12 border-[#8E2F23]/35';
      default:
        return 'text-[#5B5046] dark:text-[#CBBBA7] bg-[#E9DDCB]/60 dark:bg-[#2A231E] border-[#B98B3E]/30';
    }
  };

  const tabs: { id: AdminTab; label: string; count?: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'menu', label: 'Menu', count: menuItems.length, icon: UtensilsCrossed },
    { id: 'offers', label: 'Offers', count: offers.filter((o) => o.active).length, icon: Tag },
    { id: 'orders', label: 'Orders', count: orders.length, icon: ShoppingBag },
    { id: 'reservations', label: 'Bookings', count: reservations.length, icon: Calendar },
    { id: 'enquiries', label: 'Inbox', count: enquiries.length, icon: Mail },
    { id: 'settings', label: 'Backup', icon: Settings },
  ];

  return (
    <div className="pt-[88px] sm:pt-28 pb-24 min-h-screen bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to website
          </button>
          {unlocked && (
            <button
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#B98B3E]/40 text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock console
            </button>
          )}
        </div>

        {!unlocked ? (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto mt-8 sm:mt-14 rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 p-6 sm:p-8 space-y-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#C4623B]/15 text-[#C4623B] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-script text-xl text-[#C4623B]">{siteConfig.brandName}</p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                Admin Console
              </h1>
              <p className="text-xs sm:text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 leading-relaxed">
                Manage your pure veg menu, offers, WhatsApp orders, table reservations, enquiries,
                and JSON backups stored on this device.
              </p>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1.5">Console Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter adminPassword from siteConfig.js"
                autoFocus
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/40 text-sm focus:outline-none focus:border-[#C4623B]"
              />
            </div>
            {authError && <p className="text-xs font-medium text-[#A52E22] dark:text-[#F29C94]">{authError}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold transition-colors cursor-pointer"
            >
              Unlock Console
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Header & Quick Backup Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-script text-xl text-[#C4623B]">{siteConfig.brandName}</p>
                <h1 className="font-display text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                  Admin Console
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={exportJSON}
                  className="px-4 py-2 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export JSON
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-full border border-[#B98B3E]/50 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B]"
                >
                  <Upload className="w-3.5 h-3.5" /> Import JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </div>
            </div>

            {/* KPI Summary Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30">
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">Menu Items</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5">{menuItems.length}</p>
                <p className="text-[11px] text-[#4F5D3A] dark:text-[#9CB37B] mt-0.5">100% Vegetarian</p>
              </div>
              <div className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30">
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">Orders Logged</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5">{orders.length}</p>
                <p className="text-[11px] text-[#C4623B] dark:text-[#E3BFAE] mt-0.5 tabular-nums">
                  {activeOrdersCount} active · {formatRs(totalOrderValue)}
                </p>
              </div>
              <div className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30">
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">Reservations</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5">{reservations.length}</p>
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7] mt-0.5 tabular-nums">
                  {reservations.filter((r) => (r.status || 'requested') === 'confirmed').length} confirmed
                </p>
              </div>
              <div className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30">
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">Inbox &amp; Signups</p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5">{enquiries.length}</p>
                <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7] mt-0.5 tabular-nums">
                  {newsletterEmails.length} newsletter emails
                </p>
              </div>
            </div>

            {/* Tab Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[#B98B3E]/25">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#C4623B] text-[#FAF5EE]'
                        : 'bg-[#FAF5EE] dark:bg-[#1D1815] text-[#5B5046] dark:text-[#CBBBA7] border border-[#B98B3E]/25 hover:border-[#C4623B]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                    {typeof t.count === 'number' && (
                      <span className={`tabular-nums text-[10px] ${active ? 'text-[#FAF5EE]/85' : 'text-[#B98B3E]'}`}>
                        {t.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* MENU TAB */}
            {tab === 'menu' && (
              <div className="space-y-5">
                <form
                  onSubmit={handleAddItem}
                  className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-4 sm:p-5 space-y-3"
                >
                  <p className="text-xs font-semibold text-[#1E1915] dark:text-[#F4ECE1]">Add New Menu Item</p>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Item name *"
                      className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    />
                    <select
                      value={newCat}
                      onChange={(e) => setNewCat(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    >
                      {MENU_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Price (₹) *"
                      className="px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <input
                      type="text"
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      placeholder="Short description (optional)"
                      className="flex-1 px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    />
                    <label className="text-xs flex items-center gap-2 text-[#5B5046] dark:text-[#CBBBA7] shrink-0">
                      <input
                        type="checkbox"
                        checked={newSpicy}
                        onChange={(e) => setNewSpicy(e.target.checked)}
                      />
                      Spicy
                    </label>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add item
                    </button>
                  </div>
                </form>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#5B5046] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={menuSearch}
                      onChange={(e) => setMenuSearch(e.target.value)}
                      placeholder="Search menu items..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 text-sm"
                    />
                  </div>
                  <select
                    value={menuCatFilter}
                    onChange={(e) => setMenuCatFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 text-sm"
                  >
                    <option value="all">All categories ({menuItems.length})</option>
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={resetMenu}
                    className="px-4 py-2 rounded-xl border border-[#B98B3E]/40 text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>

                <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-sm text-left">
                    <thead className="border-b border-[#B98B3E]/25 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                      <tr>
                        <th className="p-3">Item Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price (₹)</th>
                        <th className="p-3">Spicy</th>
                        <th className="p-3 text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#B98B3E]/15">
                      {filteredMenu.map((item) => (
                        <tr key={item.id}>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <VegMark size="sm" />
                              <input
                                type="text"
                                value={item.name}
                                onChange={(e) => updateMenuItem(item.id, { name: e.target.value })}
                                className="w-full bg-transparent font-medium text-[#1E1915] dark:text-[#F4ECE1] focus:outline-none focus:underline"
                              />
                            </div>
                            {item.variants && (
                              <p className="text-[10px] text-[#B98B3E] pl-5 mt-0.5">
                                Variants: {item.variants.map((v) => `${v.label} ₹${v.price}`).join(' / ')}
                              </p>
                            )}
                          </td>
                          <td className="p-3 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                            {MENU_CATEGORIES.find((c) => c.id === item.category)?.name}
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              min={1}
                              value={item.price}
                              onChange={(e) => {
                                const val = parseFloat(e.target.value);
                                if (!isNaN(val) && val > 0) {
                                  updateMenuItem(item.id, { price: Math.round(val) });
                                }
                              }}
                              className="w-20 px-2 py-1 rounded-lg border border-[#B98B3E]/30 bg-transparent tabular-nums text-xs"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              type="checkbox"
                              checked={item.isSpicy}
                              onChange={(e) => {
                                const isSpicy = e.target.checked;
                                const nextTags = isSpicy
                                  ? Array.from(new Set([...item.tags, 'Spicy']))
                                  : item.tags.filter((t) => t !== 'Spicy');
                                updateMenuItem(item.id, { isSpicy, tags: nextTags });
                              }}
                              aria-label={`Mark ${item.name} spicy`}
                            />
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => deleteMenuItem(item.id)}
                              aria-label={`Delete ${item.name}`}
                              className="text-[#5B5046] hover:text-[#C4623B] cursor-pointer p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* OFFERS TAB */}
            {tab === 'offers' && (
              <div className="space-y-5">
                <form
                  onSubmit={handleAddOffer}
                  className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-4 sm:p-5 space-y-3"
                >
                  <p className="text-xs font-semibold">Add New Combo / Offer</p>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={offTitle}
                      onChange={(e) => setOffTitle(e.target.value)}
                      placeholder="Offer title *"
                      className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    />
                    <input
                      type="number"
                      value={offRegular}
                      onChange={(e) => setOffRegular(e.target.value)}
                      placeholder="Regular price (₹)"
                      className="px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm tabular-nums"
                    />
                    <input
                      type="number"
                      value={offCombo}
                      onChange={(e) => setOffCombo(e.target.value)}
                      placeholder="Combo price (₹) *"
                      className="px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={offSubtitle}
                      onChange={(e) => setOffSubtitle(e.target.value)}
                      placeholder="Included items description"
                      className="flex-1 px-3 py-2 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-[#C4623B] text-[#FAF5EE] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add offer
                    </button>
                  </div>
                </form>

                <div className="flex justify-end">
                  <button
                    onClick={resetOffers}
                    className="text-xs text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset default offers
                  </button>
                </div>

                <div className="space-y-3">
                  {offers.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex-1 space-y-1">
                        <input
                          type="text"
                          value={o.title}
                          onChange={(e) => updateOffer(o.id, { title: e.target.value })}
                          className="w-full font-semibold text-sm bg-transparent focus:outline-none focus:underline"
                        />
                        <input
                          type="text"
                          value={o.subtitle}
                          onChange={(e) => updateOffer(o.id, { subtitle: e.target.value })}
                          className="w-full text-xs text-[#5B5046] dark:text-[#CBBBA7] bg-transparent focus:outline-none focus:underline"
                        />
                        <p className="text-xs tabular-nums text-[#C4623B]">
                          Regular {formatRs(o.regularPrice)} → Combo {formatRs(o.comboPrice)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => updateOffer(o.id, { active: !o.active })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                            o.active
                              ? 'bg-[#4F5D3A] text-white'
                              : 'bg-[#E9DDCB] dark:bg-[#2A231E] text-[#1E1915] dark:text-[#F4ECE1]'
                          }`}
                        >
                          {o.active ? 'Active' : 'Hidden'}
                        </button>
                        <button
                          onClick={() => deleteOffer(o.id)}
                          aria-label={`Delete ${o.title}`}
                          className="text-[#5B5046] hover:text-[#C4623B] p-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {tab === 'orders' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {['all', 'pending', 'preparing', 'ready', 'completed', 'cancelled'].map((st) => (
                      <button
                        key={st}
                        onClick={() => setOrderFilter(st)}
                        className={`px-3 py-1 rounded-full text-xs capitalize cursor-pointer border ${
                          orderFilter === st
                            ? 'bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] border-transparent'
                            : 'border-[#B98B3E]/30 text-[#5B5046] dark:text-[#CBBBA7]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  {orders.length > 0 && (
                    <button
                      onClick={() => {
                        setOrders([]);
                        showToast('Orders list cleared', 'info');
                      }}
                      className="text-xs text-[#8E2F23] dark:text-[#F29C94] hover:underline cursor-pointer"
                    >
                      Clear all orders
                    </button>
                  )}
                </div>

                {visibleOrders.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] py-10 text-center rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25">
                    No matching orders logged on this device yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {visibleOrders.map((ord) => {
                      const summary = `${ord.id} | ${ord.customerName} (${ord.phone}) | ${ord.orderType} @ ${ord.pickupSlot} | ${ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')} | Total ${formatRs(ord.total)}`;
                      return (
                        <div
                          key={ord.id}
                          className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-sm">
                                {ord.id} · {ord.customerName}{' '}
                                <span className="text-xs font-normal text-[#5B5046] dark:text-[#CBBBA7]">
                                  ({ord.phone})
                                </span>
                              </p>
                              <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] capitalize">
                                {ord.orderType} · {ord.pickupSlot}
                                {ord.vehicleDetails ? ` · Vehicle: ${ord.vehicleDetails}` : ''}
                                {ord.address ? ` · ${ord.address}` : ''}
                              </p>
                            </div>
                            <span className="font-display text-lg font-bold tabular-nums text-[#C4623B]">
                              {formatRs(ord.total)}
                            </span>
                          </div>
                          <p className="text-xs text-[#1E1915] dark:text-[#F4ECE1]">
                            {ord.items.map((i) => `${i.quantity}× ${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ''}`).join(', ')}
                          </p>
                          {ord.instructions && (
                            <p className="text-xs italic text-[#5B5046] dark:text-[#CBBBA7]">Note: {ord.instructions}</p>
                          )}
                          <div className="pt-2 border-t border-[#B98B3E]/15 flex flex-wrap items-center justify-between gap-2">
                            <select
                              value={ord.status || 'pending'}
                              onChange={(e) =>
                                setOrders((prev) =>
                                  prev.map((o) =>
                                    o.id === ord.id
                                      ? { ...o, status: e.target.value as SavedOrder['status'] }
                                      : o
                                  )
                                )
                              }
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${statusBadgeClass(
                                ord.status
                              )}`}
                            >
                              <option value="pending">Pending</option>
                              <option value="preparing">Preparing</option>
                              <option value="ready">Ready</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => copyText(summary, ord.id)}
                                className="inline-flex items-center gap-1 text-xs text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#1E1915] cursor-pointer"
                              >
                                {copiedId === ord.id ? <Check className="w-3.5 h-3.5 text-[#4F5D3A]" /> : <Copy className="w-3.5 h-3.5" />}
                                Copy
                              </button>
                              <button
                                onClick={() => setOrders((prev) => prev.filter((o) => o.id !== ord.id))}
                                aria-label="Delete order"
                                className="text-[#5B5046] hover:text-[#C4623B] p-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* RESERVATIONS TAB */}
            {tab === 'reservations' && (
              <div className="space-y-3">
                {reservations.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] py-10 text-center rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25">
                    No table reservations stored locally yet.
                  </p>
                ) : (
                  reservations.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 space-y-2"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-sm">
                            {res.id} · {res.name} ({res.phone})
                          </p>
                          <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                            {res.date} at {res.slot} · {res.guests} guests · {res.occasion}
                          </p>
                        </div>
                        <select
                          value={res.status || 'requested'}
                          onChange={(e) =>
                            setReservations((prev) =>
                              prev.map((r) =>
                                r.id === res.id
                                  ? { ...r, status: e.target.value as SavedReservation['status'] }
                                  : r
                              )
                            )
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${statusBadgeClass(
                            res.status
                          )}`}
                        >
                          <option value="requested">Requested</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="seated">Seated</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      {res.notes && (
                        <p className="text-xs italic text-[#5B5046] dark:text-[#CBBBA7]">Notes: {res.notes}</p>
                      )}
                      <div className="flex items-center justify-between pt-2 border-t border-[#B98B3E]/15">
                        <a
                          href={buildWhatsAppUrl(
                            `Hi ${res.name}, your table reservation (${res.id}) at HOW Cafe for ${res.guests} guests on ${res.date} at ${res.slot} is confirmed!`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E7D32] dark:text-[#66BB6A] hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> Confirm on WhatsApp
                        </a>
                        <button
                          onClick={() => setReservations((prev) => prev.filter((r) => r.id !== res.id))}
                          className="text-[#5B5046] hover:text-[#C4623B] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ENQUIRIES & NEWSLETTER TAB */}
            {tab === 'enquiries' && (
              <div className="space-y-5">
                {newsletterEmails.length > 0 && (
                  <div className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold">
                        Newsletter Subscribers ({newsletterEmails.length})
                      </p>
                      <button
                        onClick={() => copyText(newsletterEmails.join(', '), 'emails')}
                        className="inline-flex items-center gap-1 text-xs text-[#C4623B] cursor-pointer"
                      >
                        {copiedId === 'emails' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        Copy all
                      </button>
                    </div>
                    <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] break-all">
                      {newsletterEmails.join(', ')}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {['all', 'event', 'contact', 'gift', 'newsletter'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setEnquiryFilter(t)}
                      className={`px-3 py-1 rounded-full text-xs capitalize cursor-pointer border ${
                        enquiryFilter === t
                          ? 'bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] border-transparent'
                          : 'border-[#B98B3E]/30 text-[#5B5046] dark:text-[#CBBBA7]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {visibleEnquiries.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] py-10 text-center rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25">
                    No enquiries found.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {visibleEnquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-2xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-sm capitalize">
                            {enq.type} · {enq.name}{' '}
                            {enq.phone && <span className="font-normal text-xs text-[#5B5046] dark:text-[#CBBBA7]">({enq.phone})</span>}
                            {enq.email && <span className="font-normal text-xs text-[#5B5046] dark:text-[#CBBBA7]">({enq.email})</span>}
                          </p>
                          <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">{enq.details}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() =>
                              setEnquiries((prev) =>
                                prev.map((x) =>
                                  x.id === enq.id
                                    ? { ...x, status: x.status === 'handled' ? 'open' : 'handled' }
                                    : x
                                )
                              )
                            }
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${statusBadgeClass(
                              enq.status
                            )}`}
                          >
                            {enq.status === 'handled' ? 'Handled' : 'Mark handled'}
                          </button>
                          <button
                            onClick={() => setEnquiries((prev) => prev.filter((x) => x.id !== enq.id))}
                            className="text-[#5B5046] hover:text-[#C4623B] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SETTINGS & BACKUP TAB */}
            {tab === 'settings' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl p-5 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 space-y-3">
                  <h2 className="font-display text-xl font-bold">Data Backup &amp; Restore</h2>
                  <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] leading-relaxed">
                    Export all menu edits, offers, orders, reservations, enquiries, and newsletter
                    signups as a JSON file, or restore a previous backup.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={exportJSON}
                      className="px-4 py-2 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Export Backup
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-full border border-[#B98B3E]/50 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" /> Restore Backup
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl p-5 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 space-y-3">
                  <h2 className="font-display text-xl font-bold">Where to Edit Site Details</h2>
                  <ul className="text-xs text-[#5B5046] dark:text-[#CBBBA7] space-y-1.5 leading-relaxed">
                    <li><strong>Phone, hours, Zomato/Swiggy &amp; password:</strong> <code>src/data/siteConfig.js</code></li>
                    <li><strong>Default menu &amp; prices:</strong> <code>src/data/menu.js</code></li>
                    <li><strong>Google reviews:</strong> <code>src/data/reviews.js</code></li>
                    <li><strong>Default offers, events &amp; FAQs:</strong> <code>src/data/content.js</code></li>
                  </ul>
                  <p className="text-[11px] text-[#C4623B]">
                    Remember: browser-local console data stays on this browser unless exported.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
