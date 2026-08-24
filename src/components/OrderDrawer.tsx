import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrderDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    gst,
    deliveryFee,
    total,
    appliedPromo,
    setIsOrderModalOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div 
        className="w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl border-l border-[#DFCBB5] animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="p-5 bg-[#3D2619] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4A373]" />
            <div>
              <h3 className="font-display text-lg font-bold text-white">Your Order Basket</h3>
              <p className="text-xs text-[#D4A373]">{cart.length} unique item{cart.length === 1 ? '' : 's'}</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#7A6455]">
              <div className="w-16 h-16 rounded-full bg-[#EFE6DA] flex items-center justify-center mb-3">
                <ShoppingBag className="w-8 h-8 text-[#A8917E]" />
              </div>
              <h4 className="font-display text-lg font-bold text-[#3D2619]">Your cart is empty</h4>
              <p className="text-xs text-[#6B5446] mt-1 max-w-xs">
                Explore our menu and add artisan coffees, grilled sandwiches, and freshly baked desserts!
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#8C5E3C] text-white text-xs font-semibold hover:bg-[#724B2F] transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            cart.map((ci) => (
              <div
                key={ci.item.id}
                className="p-3.5 rounded-2xl bg-white border border-[#E8DFC8] flex items-start gap-3 shadow-2xs"
              >
                <img
                  src={ci.item.image}
                  alt={ci.item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E8DFC8]"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5 className="font-display font-bold text-sm text-[#2C1D15] truncate">
                      {ci.item.name}
                    </h5>
                    <button
                      onClick={() => removeFromCart(ci.item.id)}
                      className="text-[#A18875] hover:text-rose-600 p-0.5"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs font-bold text-[#8C5E3C] mt-0.5">
                    ₹{ci.item.price * ci.quantity}
                  </p>

                  {ci.customization?.milkChoice && (
                    <p className="text-[10px] text-[#7A6253]">
                      Milk: {ci.customization.milkChoice}
                    </p>
                  )}

                  {/* Quantity adjustment */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-2 bg-[#FAF7F2] border border-[#DFCBB5] rounded-lg px-2 py-0.5">
                      <button
                        onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                        className="text-xs font-bold text-[#8C5E3C] hover:text-[#3D2619] px-1"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-[#3D2619]">{ci.quantity}</span>
                      <button
                        onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                        className="text-xs font-bold text-[#8C5E3C] hover:text-[#3D2619] px-1"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 bg-[#F3ECE0] border-t border-[#DFCBB5] space-y-3">
            <div className="space-y-1.5 text-xs text-[#6B5446]">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold text-[#3D2619]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%):</span>
                <span className="font-semibold text-[#3D2619]">₹{gst}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Promo ({appliedPromo.code}):</span>
                  <span>-₹{appliedPromo.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#3D2619] pt-2 border-t border-[#DFCBB5]">
                <span>Estimated Total:</span>
                <span className="font-display text-[#8C5E3C]">₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsOrderModalOpen(true);
              }}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#3D2619] text-white font-bold text-sm hover:bg-[#25170F] active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Proceed to Place Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
