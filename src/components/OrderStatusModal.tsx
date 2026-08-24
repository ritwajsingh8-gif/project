import React from 'react';
import { CheckCircle2, Clock, MapPin, Phone, MessageCircle, X, Coffee, ArrowRight, Download } from 'lucide-react';
import { PlacedOrder } from '../types';
import { CAFE_INFO } from '../data/menu';

interface OrderStatusModalProps {
  order: PlacedOrder | null;
  isOpen: boolean;
  onClose: () => void;
}

export const OrderStatusModal: React.FC<OrderStatusModalProps> = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null;

  const shareOnWhatsApp = () => {
    const itemsList = order.items
      .map((i) => `• ${i.quantity}x ${i.item.name} (₹${i.item.price * i.quantity})`)
      .join('\n');
    const msg = `*Brew & Bite Order Confirmation*\n\nOrder ID: ${order.orderId}\nCustomer: ${order.customerName}\nPhone: ${order.phone}\nType: ${order.orderType.toUpperCase()}\n${order.address ? `Address: ${order.address}\n` : ''}\n*Items:*\n${itemsList}\n\n*Total Paid/Due: ₹${order.total}*\nSpecial Instructions: ${order.specialInstructions || 'None'}\n\nThank you for choosing Brew & Bite, Dehradun! ☕`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-[#FAF7F2] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#DFCBB5] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3D2619] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-[#D4A373]">
                Order Confirmed
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Order #{order.orderId}
              </h3>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Status Timeline */}
          <div className="bg-white p-4 rounded-2xl border border-[#E8DFC8] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#7A6455]">
              <span className="font-semibold text-[#3D2619]">Estimated Preparation:</span>
              <span className="font-bold text-[#8C5E3C] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {order.estimatedTime}
              </span>
            </div>

            {/* Stepper Progress */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] font-semibold">
              <div className="flex flex-col items-center gap-1 text-[#3D2619]">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                  ✓
                </div>
                <span>Received</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-[#8C5E3C]">
                <div className="w-6 h-6 rounded-full bg-[#8C5E3C] text-white flex items-center justify-center text-xs animate-pulse">
                  <Coffee className="w-3 h-3" />
                </div>
                <span>Brewing & Baking</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-[#9E8877]">
                <div className="w-6 h-6 rounded-full bg-[#EFE6DA] text-[#7A6455] flex items-center justify-center text-xs">
                  3
                </div>
                <span>{order.orderType === 'pickup' ? 'Ready for Pickup' : 'Out for Delivery'}</span>
              </div>
            </div>
          </div>

          {/* Customer & Fulfillment info */}
          <div className="bg-[#F6EFE6] p-4 rounded-2xl border border-[#E3D1BE] text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#7A6253]">Customer:</span>
              <span className="font-bold text-[#3D2619]">{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A6253]">Phone:</span>
              <span className="font-bold text-[#3D2619]">{order.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A6253]">Fulfillment:</span>
              <span className="font-bold uppercase px-2 py-0.5 rounded bg-white text-[#8C5E3C] border border-[#DFCBB5]">
                {order.orderType === 'pickup' ? 'Counter Pickup (21 Rajpur Rd)' : 'Home Delivery in Dehradun'}
              </span>
            </div>
            {order.address && (
              <div className="flex justify-between pt-1 border-t border-[#DFCBB5]">
                <span className="text-[#7A6253]">Delivery Address:</span>
                <span className="font-medium text-[#3D2619] text-right max-w-[200px]">{order.address}</span>
              </div>
            )}
            {order.specialInstructions && (
              <div className="flex justify-between pt-1 border-t border-[#DFCBB5]">
                <span className="text-[#7A6253]">Notes:</span>
                <span className="italic text-[#3D2619] text-right">{order.specialInstructions}</span>
              </div>
            )}
          </div>

          {/* Ordered items receipt */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A6253]">Order Summary</h4>
            <div className="space-y-2 border-t border-b border-[#E8DFC8] py-3">
              {order.items.map((ci, idx) => (
                <div key={idx} className="flex justify-between text-xs sm:text-sm">
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-[#8C5E3C]">{ci.quantity}x</span>
                    <div>
                      <p className="font-semibold text-[#3D2619]">{ci.item.name}</p>
                      {ci.customization?.milkChoice && (
                        <p className="text-[11px] text-[#7A6253]">{ci.customization.milkChoice}</p>
                      )}
                    </div>
                  </div>
                  <span className="font-bold text-[#3D2619]">₹{ci.item.price * ci.quantity}</span>
                </div>
              ))}
            </div>

            {/* Total breakdown */}
            <div className="space-y-1 text-xs pt-1">
              <div className="flex justify-between text-[#7A6253]">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#7A6253]">
                <span>GST (5%)</span>
                <span>₹{order.gst}</span>
              </div>
              {order.deliveryFee > 0 && (
                <div className="flex justify-between text-[#7A6253]">
                  <span>Delivery Fee</span>
                  <span>₹{order.deliveryFee}</span>
                </div>
              )}
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount Applied</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm sm:text-base font-bold text-[#3D2619] pt-2 border-t border-[#DFCBB5]">
                <span>Total Amount:</span>
                <span className="font-display text-[#8C5E3C]">₹{order.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 sm:p-5 bg-[#EFE6DA] border-t border-[#DFCBB5] flex flex-col sm:flex-row gap-2">
          <button
            onClick={shareOnWhatsApp}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#25D366] text-white font-semibold text-xs sm:text-sm hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Order via WhatsApp</span>
          </button>

          <a
            href={`tel:${CAFE_INFO.phone}`}
            className="py-2.5 px-4 rounded-xl bg-white border border-[#D5C4AF] text-[#3D2619] font-semibold text-xs sm:text-sm hover:bg-[#F8F4EE] transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#8C5E3C]" />
            <span>Call Café</span>
          </a>
        </div>
      </div>
    </div>
  );
};
