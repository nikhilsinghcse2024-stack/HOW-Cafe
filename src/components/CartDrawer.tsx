import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRs } from '../utils/hours';
import { siteConfig } from '../data/siteConfig';
import { VegMark } from './VegMark';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    scrollToSection,
  } = useApp();
  const [splitPeople, setSplitPeople] = useState(2);
  const [showSplit, setShowSplit] = useState(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    scrollToSection('order');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-[#14110F]/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-full max-w-md bg-[#F4ECE1] dark:bg-[#14110F] h-full shadow-2xl border-l border-[#B98B3E]/35 flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#B98B3E]/25">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#C4623B]" />
                <h2 className="font-display text-xl font-semibold text-[#1E1915] dark:text-[#F4ECE1]">
                  Your Order
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#251F1B] text-[#1E1915] dark:text-[#F4ECE1] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#E9DDCB] dark:bg-[#251F1B] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#C4623B]" />
                </div>
                <p className="font-display text-lg font-medium text-[#1E1915] dark:text-[#F4ECE1]">
                  Your bag is empty
                </p>
                <p className="text-sm text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 max-w-xs">
                  Add cold coffee, pasta, momos, or burgers from our 100% vegetarian menu.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    scrollToSection('menu');
                  }}
                  className="mt-5 px-5 py-2.5 rounded-full bg-[#C4623B] text-[#FAF5EE] text-sm font-medium cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-xl p-3.5 bg-[#FAF5EE] dark:bg-[#1D1815] border border-[#B98B3E]/25 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <VegMark size="sm" />
                          <p className="text-sm font-semibold text-[#1E1915] dark:text-[#F4ECE1] truncate">
                            {item.name}
                          </p>
                        </div>
                        {item.variantLabel && (
                          <p className="text-xs text-[#C4623B] dark:text-[#E3BFAE] mt-0.5 pl-5">
                            Variant: {item.variantLabel}
                          </p>
                        )}
                        {item.notes && (
                          <p className="text-xs text-[#5B5046] dark:text-[#CBBBA7] mt-0.5 pl-5 italic">
                            Note: {item.notes}
                          </p>
                        )}
                        <p className="text-xs font-medium text-[#5B5046] dark:text-[#CBBBA7] mt-1.5 pl-5 tabular-nums">
                          {formatRs(item.unitPrice)} × {item.quantity} ={' '}
                          <span className="text-[#1E1915] dark:text-[#F4ECE1] font-semibold">
                            {formatRs(item.unitPrice * item.quantity)}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="flex items-center border border-[#B98B3E]/40 rounded-full overflow-hidden">
                          <button
                            onClick={() => updateCartQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#E9DDCB] dark:hover:bg-[#2A231E] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Remove item"
                          className="text-[#5B5046] hover:text-[#C4623B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={clearCart}
                    className="text-xs text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#C4623B] underline cursor-pointer pt-1"
                  >
                    Clear cart
                  </button>
                </div>

                <div className="p-4 sm:p-5 pb-safe border-t border-[#B98B3E]/30 bg-[#EDE2D3] dark:bg-[#1A1512] space-y-3">
                  {/* Inline group bill splitter */}
                  <button
                    onClick={() => setShowSplit((s) => !s)}
                    className="flex items-center justify-between w-full text-xs text-[#5B5046] dark:text-[#CBBBA7] hover:text-[#1E1915] dark:hover:text-[#F4ECE1] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Users className="w-3.5 h-3.5 text-[#B98B3E]" />
                      Split bill with friends
                    </span>
                    <span className="tabular-nums text-[#C4623B] dark:text-[#E3BFAE]">
                      {formatRs(Math.ceil(cartTotal / splitPeople))} / person
                    </span>
                  </button>
                  {showSplit && (
                    <div className="flex items-center justify-between gap-2 text-xs bg-[#FAF5EE] dark:bg-[#251F1B] p-2.5 rounded-lg border border-[#B98B3E]/25">
                      <span>People:</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSplitPeople((n) => Math.max(1, n - 1))}
                          className="w-6 h-6 rounded-full border border-[#B98B3E]/40 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-semibold tabular-nums w-4 text-center">{splitPeople}</span>
                        <button
                          onClick={() => setSplitPeople((n) => Math.min(20, n + 1))}
                          className="w-6 h-6 rounded-full border border-[#B98B3E]/40 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="text-sm font-medium text-[#1E1915] dark:text-[#F4ECE1]">Subtotal</p>
                      <p className="text-[11px] text-[#5B5046] dark:text-[#CBBBA7]">
                        {siteConfig.taxInclusive ? 'Inclusive of all taxes' : 'Prices as per menu'} · Pay at pickup/delivery
                      </p>
                    </div>
                    <p className="font-display text-2xl font-bold text-[#1E1915] dark:text-[#F4ECE1] tabular-nums">
                      {formatRs(cartTotal)}
                    </p>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-full bg-[#C4623B] hover:bg-[#A9502D] text-[#FAF5EE] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Proceed to Order
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
