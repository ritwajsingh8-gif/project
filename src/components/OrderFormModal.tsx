import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Trash2, Tag, Check, ArrowRight, Clock, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS, CAFE_INFO } from '../data/menu';
import { MenuItem, PlacedOrder } from '../types';

interface OrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderFormModal: React.FC<OrderFormModalProps> = ({ isOpen, onClose }) => {
  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    gst,
    deliveryFee,
    total,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    addPlacedOrder,
    showToast,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string>(MENU_ITEMS[0].id);
  const [addQuantity, setAddQuantity] = useState<number>(1);
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string; cart?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleAddItemFromDropdown = () => {
    const itemToAdd = MENU_ITEMS.find((i) => i.id === selectedItemId);
    if (itemToAdd) {
      addToCart(itemToAdd, addQuantity);
      setAddQuantity(1);
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const result = applyPromoCode(promoInput);
    if (!result.success) {
      setPromoError(result.message);
    } else {
      setPromoError('');
      setPromoInput('');
    }
  };

  const validateForm = () => {
    const newErrors: { name?: string; phone?: string; address?: string; cart?: string } = {};

    if (!customerName.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (customerName.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your phone number';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (orderType === 'delivery' && !address.trim()) {
      newErrors.address = 'Please enter delivery address in Dehradun';
    }

    if (cart.length === 0) {
      newErrors.cart = 'Please select at least one item to order';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = 'BB-' + Math.floor(1000 + Math.random() * 9000);
      const newOrder: PlacedOrder = {
        orderId,
        timestamp: new Date().toISOString(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        orderType,
        address: orderType === 'delivery' ? address.trim() : undefined,
        items: [...cart],
        subtotal,
        gst,
        deliveryFee: orderType === 'delivery' ? deliveryFee : 0,
        discount: appliedPromo ? appliedPromo.discount : 0,
        total: orderType === 'delivery' ? total : Math.max(0, subtotal + gst - (appliedPromo ? appliedPromo.discount : 0)),
        status: 'received',
        estimatedTime: orderType === 'pickup' ? '15-20 mins' : '30-40 mins',
        specialInstructions: specialInstructions.trim() || undefined,
      };

      addPlacedOrder(newOrder);
      setIsSubmitting(false);
      onClose();
      showToast(`Order #${orderId} placed successfully!`, 'success');
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-[#FAF7F2] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#DFCBB5] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3D2619] text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#8C5E3C] text-white flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#D4A373] font-bold">
                Online Ordering
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Place Your Order
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-5 sm:p-7 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Section 1: Customer Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A6455] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8C5E3C]"></span>
              1. Customer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                  Customer Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-white focus:outline-none focus:ring-2 text-[#3D2619] ${
                    errors.name ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                  }`}
                />
                {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                  Phone Number <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-white focus:outline-none focus:ring-2 text-[#3D2619] ${
                    errors.phone ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                  }`}
                />
                {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Order Type (Pickup or Delivery) */}
          <div className="space-y-3 pt-3 border-t border-[#E8DFC8]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A6455] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8C5E3C]"></span>
              2. Pickup / Delivery Option
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOrderType('pickup')}
                className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                  orderType === 'pickup'
                    ? 'border-[#8C5E3C] bg-[#EFE6DA] text-[#3D2619] shadow-xs'
                    : 'border-[#DFCBB5] bg-white text-[#5E493D] hover:bg-[#F7F2E8]'
                }`}
              >
                <div className={`p-2 rounded-xl ${orderType === 'pickup' ? 'bg-[#8C5E3C] text-white' : 'bg-[#EFE6DA] text-[#7A6253]'}`}>
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold">Counter Pickup</p>
                  <p className="text-[11px] text-[#7A6253]">21 Rajpur Road, Dehradun</p>
                  <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">Free • 15-20 mins</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOrderType('delivery')}
                className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                  orderType === 'delivery'
                    ? 'border-[#8C5E3C] bg-[#EFE6DA] text-[#3D2619] shadow-xs'
                    : 'border-[#DFCBB5] bg-white text-[#5E493D] hover:bg-[#F7F2E8]'
                }`}
              >
                <div className={`p-2 rounded-xl ${orderType === 'delivery' ? 'bg-[#8C5E3C] text-white' : 'bg-[#EFE6DA] text-[#7A6253]'}`}>
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold">Home Delivery</p>
                  <p className="text-[11px] text-[#7A6253]">Dehradun City Limits</p>
                  <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">Free over ₹350 • 30-40 mins</p>
                </div>
              </button>
            </div>

            {orderType === 'delivery' && (
              <div className="pt-2">
                <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                  Delivery Address & Landmark <span className="text-rose-600">*</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Flat/House No, Street, Landmark near Rajpur Rd, Karanpur, EC Road, Dalanwala..."
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) setErrors({ ...errors, address: undefined });
                  }}
                  className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-white focus:outline-none focus:ring-2 text-[#3D2619] ${
                    errors.address ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                  }`}
                />
                {errors.address && <p className="text-xs text-rose-600 mt-1">{errors.address}</p>}
              </div>
            )}
          </div>

          {/* Section 3: Select Item & Quantity (Direct Selector) */}
          <div className="space-y-3 pt-3 border-t border-[#E8DFC8]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A6455] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8C5E3C]"></span>
              3. Select Item & Quantity
            </h3>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#F3ECE0] p-3 rounded-2xl border border-[#DFCBB5]">
              <div className="flex-1">
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-[#D5C4AF] bg-white text-[#3D2619] font-medium focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                >
                  {MENU_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      [{item.category.toUpperCase()}] {item.name} — ₹{item.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between sm:justify-start gap-2">
                <div className="flex items-center gap-2 bg-white border border-[#D5C4AF] rounded-xl px-2 py-1">
                  <span className="text-xs font-semibold text-[#7A6455]">Qty:</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={addQuantity}
                    onChange={(e) => setAddQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-12 text-center text-xs font-bold text-[#3D2619] bg-transparent focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddItemFromDropdown}
                  className="py-2.5 px-4 rounded-xl bg-[#3D2619] text-white text-xs font-semibold hover:bg-[#2B1B12] active:scale-95 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Plus className="w-4 h-4 text-[#D4A373]" />
                  <span>Add Item</span>
                </button>
              </div>
            </div>

            {/* Current Order Items Cart List */}
            {cart.length > 0 ? (
              <div className="space-y-2 pt-2">
                <p className="text-xs font-bold text-[#3D2619]">Your Selected Items ({cart.length}):</p>
                <div className="space-y-2 bg-white p-3 rounded-2xl border border-[#DFCBB5] max-h-48 overflow-y-auto">
                  {cart.map((ci) => (
                    <div
                      key={ci.item.id}
                      className="flex items-center justify-between gap-2 py-1.5 border-b border-[#F0E8DD] last:border-0 text-xs sm:text-sm"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#3D2619] truncate">{ci.item.name}</p>
                        <p className="text-[11px] text-[#7A6455]">₹{ci.item.price} each</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-[#FAF7F2] border border-[#E8DFC8] rounded-lg px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                            className="font-bold text-[#8C5E3C] hover:text-[#3D2619] px-1"
                          >
                            -
                          </button>
                          <span className="font-bold text-xs text-[#3D2619]">{ci.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                            className="font-bold text-[#8C5E3C] hover:text-[#3D2619] px-1"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-bold text-[#3D2619] w-14 text-right">
                          ₹{ci.item.price * ci.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(ci.item.id)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 text-center">
                <p className="text-xs text-amber-800 font-medium">
                  Your order list is empty. Use the selector above or browse our menu!
                </p>
                {errors.cart && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.cart}</p>}
              </div>
            )}
          </div>

          {/* Section 4: Special Instructions */}
          <div className="space-y-2 pt-3 border-t border-[#E8DFC8]">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#7A6455]">
              4. Special Instructions
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Less sugar in latte, make peri-peri fries extra crispy, extra napkins..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C] text-[#3D2619]"
            />
          </div>

          {/* Section 5: Promo Code & Bill Summary */}
          <div className="pt-3 border-t border-[#E8DFC8] space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (e.g. DEHRADUN15)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                className="flex-1 text-xs p-2.5 rounded-xl border border-[#D5C4AF] bg-white uppercase tracking-wider font-semibold focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="py-2.5 px-4 rounded-xl bg-[#8C5E3C] text-white text-xs font-bold hover:bg-[#724B2F] transition-colors whitespace-nowrap"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="text-xs text-rose-600">{promoError}</p>}
            {appliedPromo && (
              <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                <span className="font-semibold">✓ Coupon {appliedPromo.code} applied (-₹{appliedPromo.discount})</span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Bill breakdown */}
            <div className="bg-[#F3ECE0] p-3.5 rounded-2xl text-xs space-y-1.5 text-[#6B5446]">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-[#3D2619]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%):</span>
                <span className="font-semibold text-[#3D2619]">₹{gst}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  <span className="font-semibold text-[#3D2619]">
                    {deliveryFee === 0 ? <span className="text-emerald-700 font-bold">FREE</span> : `₹${deliveryFee}`}
                  </span>
                </div>
              )}
              {appliedPromo && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Promo Discount:</span>
                  <span>-₹{appliedPromo.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm sm:text-base font-bold text-[#3D2619] pt-2 border-t border-[#DFCBB5]">
                <span>Grand Total:</span>
                <span className="font-display text-[#8C5E3C]">
                  ₹{orderType === 'delivery' ? total : Math.max(0, subtotal + gst - (appliedPromo ? appliedPromo.discount : 0))}
                </span>
              </div>
            </div>
          </div>

          {/* Place Order CTA Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full py-4 px-6 rounded-2xl bg-[#3D2619] text-white font-bold text-sm sm:text-base hover:bg-[#25170F] active:scale-[0.99] disabled:opacity-50 transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Placing your order...</span>
              ) : (
                <>
                  <span>Place Order</span>
                  <span>•</span>
                  <span>
                    ₹{orderType === 'delivery' ? total : Math.max(0, subtotal + gst - (appliedPromo ? appliedPromo.discount : 0))}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-[#7A6455] mt-2">
              Pay via Cash on Delivery, UPI QR, or Card upon pickup/delivery.
            </p>
          </div>

        </form>
      </div>
    </div>
  );
};
