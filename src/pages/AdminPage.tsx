import React, { useState } from 'react';
import { Lock, AlertTriangle, Download, RotateCcw, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { MENU_CATEGORIES } from '../data/menu';
import { useApp } from '../context/AppContext';
import { formatRs } from '../utils/hours';

export const AdminPage: React.FC = () => {
  const {
    navigate,
    menuItems,
    setMenuItems,
    resetMenu,
    offers,
    setOffers,
    orders,
    reservations,
    enquiries,
    newsletterEmails,
    showToast,
  } = useApp();

  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'menu' | 'offers' | 'orders' | 'reservations' | 'enquiries'>('menu');

  // New menu item form
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState(MENU_CATEGORIES[0].id);
  const [newPrice, setNewPrice] = useState('');
  const [newSpicy, setNewSpicy] = useState(false);

  const isDefaultPassword = siteConfig.adminPassword === 'CHANGE_ME';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === siteConfig.adminPassword) {
      setUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Check adminPassword in src/data/siteConfig.js.');
    }
  };

  const exportJSON = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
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
    a.download = `how-cafe-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported JSON backup');
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(newPrice);
    if (!newName.trim() || isNaN(p) || p <= 0) return;
    setMenuItems([
      {
        id: `custom-${Date.now()}`,
        category: newCat,
        name: newName.trim(),
        price: Math.round(p),
        description: 'Added via local admin panel.',
        tags: newSpicy ? ['Spicy'] : [],
        isSpicy: newSpicy,
        isVeg: true,
      },
      ...menuItems,
    ]);
    setNewName('');
    setNewPrice('');
    setNewSpicy(false);
    showToast('Menu item added (saved in localStorage)');
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter((i) => i.id !== id));
    showToast('Item removed locally', 'info');
  };

  const updateItemPrice = (id: string, price: number) => {
    if (isNaN(price) || price <= 0) return;
    setMenuItems(menuItems.map((i) => (i.id === id ? { ...i, price: Math.round(price) } : i)));
  };

  const toggleOfferActive = (id: string) => {
    setOffers(offers.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F4ECE1] dark:bg-[#14110F]">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to HOW Cafe website
        </button>

        {isDefaultPassword && (
          <div className="mb-6 p-4 rounded-xl bg-[#B98B3E]/18 border border-[#B98B3E] text-[#1E1915] dark:text-[#F4ECE1] flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B98B3E] shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <p className="font-semibold">Security Notice — Default Password Active</p>
              <p className="mt-0.5">
                <code>adminPassword</code> in <code>src/data/siteConfig.js</code> is still set to{' '}
                <strong>CHANGE_ME</strong>. This /admin page is a client-side localStorage convenience
                tool, not real server-side security.
              </p>
            </div>
          </div>
        )}

        {!unlocked ? (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto mt-10 rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/35 p-7 space-y-4"
          >
            <div className="w-11 h-11 rounded-full bg-[#C4623B]/15 text-[#C4623B] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                HOW Cafe Local Admin
              </h1>
              <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1">
                Manage menu items, offers, orders, reservations &amp; enquiries stored on this browser.
              </p>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/35 text-sm"
            />
            {authError && <p className="text-xs text-[#A52E22] dark:text-[#F29C94]">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-semibold cursor-pointer"
            >
              Unlock Admin
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-bold text-[#1E1915] dark:text-[#F4ECE1]">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                  Stored locally in localStorage · {menuItems.length} menu items · {orders.length} orders · {reservations.length} reservations · {enquiries.length} enquiries
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={exportJSON}
                  className="px-4 py-2 rounded-full bg-[#14110F] dark:bg-[#F4ECE1] text-[#F4ECE1] dark:text-[#14110F] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export JSON
                </button>
                <button
                  onClick={resetMenu}
                  className="px-4 py-2 rounded-full border border-[#B98B3E]/50 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Menu
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-[#B98B3E]/25 pb-3">
              {(['menu', 'offers', 'orders', 'reservations', 'enquiries'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold capitalize cursor-pointer ${
                    tab === t
                      ? 'bg-[#C4623B] text-[#FAF5EE]'
                      : 'bg-[#FAF5EE] dark:bg-[#1D1815] text-[#5B5046] dark:text-[#CBBBA7] border border-[#B98B3E]/25'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {tab === 'menu' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddItem}
                  className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-center"
                >
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="New item name"
                    className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/30 text-sm"
                  />
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/30 text-sm"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="Price (₹)"
                    className="px-3 py-2 rounded-lg bg-[#F4ECE1] dark:bg-[#14110F] border border-[#B98B3E]/30 text-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#C4623B] text-[#FAF5EE] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                  <label className="sm:col-span-5 text-xs flex items-center gap-2 text-[#5B5046] dark:text-[#CBBBA7]">
                    <input
                      type="checkbox"
                      checked={newSpicy}
                      onChange={(e) => setNewSpicy(e.target.checked)}
                    />
                    Mark as Spicy (all items remain 100% Vegetarian)
                  </label>
                </form>

                <div className="rounded-2xl bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 overflow-x-auto">
                  <table className="w-full min-w-[460px] text-sm text-left">
                    <thead className="border-b border-[#B98B3E]/25 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                      <tr>
                        <th className="p-3">Item</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price (₹)</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#B98B3E]/15">
                      {menuItems.map((item) => (
                        <tr key={item.id}>
                          <td className="p-3 font-medium">{item.name}</td>
                          <td className="p-3 text-xs text-[#5B5046] dark:text-[#CBBBA7]">
                            {MENU_CATEGORIES.find((c) => c.id === item.category)?.name}
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              value={item.price}
                              onChange={(e) => updateItemPrice(item.id, parseFloat(e.target.value))}
                              className="w-20 px-2 py-1 rounded border border-[#B98B3E]/30 bg-transparent tabular-nums text-xs"
                            />
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => deleteMenuItem(item.id)}
                              className="text-[#5B5046] hover:text-[#C4623B] cursor-pointer"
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

            {tab === 'offers' && (
              <div className="space-y-3">
                {offers.map((o) => (
                  <div
                    key={o.id}
                    className="rounded-xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-sm">{o.title}</p>
                      <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7]">{o.subtitle}</p>
                    </div>
                    <button
                      onClick={() => toggleOfferActive(o.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        o.active ? 'bg-[#4F5D3A] text-white' : 'bg-[#E9DDCB] text-[#1E1915]'
                      }`}
                    >
                      {o.active ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === 'orders' && (
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7]">No orders stored locally yet.</p>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                        <span>{ord.id} · {ord.customerName} ({ord.phone})</span>
                        <span className="tabular-nums text-[#C4623B]">{formatRs(ord.total)}</span>
                      </div>
                      <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1">
                        {ord.orderType} · {ord.pickupSlot} · {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'reservations' && (
              <div className="space-y-3">
                {reservations.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7]">No reservations stored locally yet.</p>
                ) : (
                  reservations.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 text-sm"
                    >
                      <p className="font-semibold">
                        {res.id} · {res.name} ({res.phone}) — {res.guests} guests
                      </p>
                      <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1">
                        {res.date} at {res.slot} · {res.occasion}{res.notes ? ` · ${res.notes}` : ''}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'enquiries' && (
              <div className="space-y-3">
                {enquiries.length === 0 ? (
                  <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7]">No enquiries or signups yet.</p>
                ) : (
                  enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="rounded-xl p-4 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/30 text-sm"
                    >
                      <p className="font-semibold capitalize">
                        {enq.type} · {enq.name} {enq.phone ? `(${enq.phone})` : ''} {enq.email ? `(${enq.email})` : ''}
                      </p>
                      <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-1">{enq.details}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
