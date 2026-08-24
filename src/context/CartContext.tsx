import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, PlacedOrder, TableReservation, ContactMessage } from '../types';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, customization?: CartItem['customization']) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  gst: number;
  deliveryFee: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isReservationOpen: boolean;
  setIsReservationOpen: (open: boolean) => void;
  isOrderModalOpen: boolean;
  setIsOrderModalOpen: (open: boolean) => void;
  activeOrder: PlacedOrder | null;
  setActiveOrder: (order: PlacedOrder | null) => void;
  recentOrders: PlacedOrder[];
  addPlacedOrder: (order: PlacedOrder) => void;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  appliedPromo: { code: string; discount: number } | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('brew_bite_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem('brew_bite_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeOrder, setActiveOrder] = useState<PlacedOrder | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('brew_bite_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('brew_bite_orders', JSON.stringify(recentOrders));
    } catch (e) {
      console.error(e);
    }
  }, [recentOrders]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (item: MenuItem, quantity = 1, customization?: CartItem['customization']) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (customization) {
          updated[existingIndex].customization = customization;
        }
        return updated;
      }
      return [...prev, { item, quantity, customization }];
    });
    showToast(`Added ${quantity}x ${item.name} to your order`, 'success');
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const item = prev.find((ci) => ci.item.id === itemId);
      if (item) {
        showToast(`Removed ${item.item.name}`, 'info');
      }
      return prev.filter((ci) => ci.item.id !== itemId);
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity } : ci))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const applyPromoCode = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'DEHRADUN15') {
      if (subtotal < 300) {
        return { success: false, message: 'DEHRADUN15 requires a minimum order of ₹300' };
      }
      const disc = Math.round(subtotal * 0.15);
      setAppliedPromo({ code: cleanCode, discount: disc });
      showToast(`Promo DEHRADUN15 applied! ₹${disc} discount`, 'success');
      return { success: true, message: `15% discount applied (Saved ₹${disc})` };
    }
    if (cleanCode === 'FIRSTBREW') {
      if (subtotal < 250) {
        return { success: false, message: 'FIRSTBREW requires a minimum order of ₹250' };
      }
      setAppliedPromo({ code: cleanCode, discount: 50 });
      showToast(`Promo FIRSTBREW applied! ₹50 discount`, 'success');
      return { success: true, message: `₹50 flat discount applied!` };
    }
    if (cleanCode === 'STUDENT10') {
      if (subtotal < 200) {
        return { success: false, message: 'STUDENT10 requires a minimum order of ₹200' };
      }
      const disc = Math.round(subtotal * 0.10);
      setAppliedPromo({ code: cleanCode, discount: disc });
      showToast(`Student discount applied! ₹${disc} off`, 'success');
      return { success: true, message: `10% Student discount applied (Saved ₹${disc})` };
    }
    return { success: false, message: 'Invalid promo code. Try DEHRADUN15 or FIRSTBREW' };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast('Promo code removed', 'info');
  };

  const addPlacedOrder = (order: PlacedOrder) => {
    setRecentOrders((prev) => [order, ...prev.slice(0, 10)]);
    setActiveOrder(order);
    clearCart();
  };

  const totalItems = cart.reduce((acc, ci) => acc + ci.quantity, 0);
  const subtotal = cart.reduce((acc, ci) => acc + ci.item.price * ci.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST for café
  const deliveryFee = subtotal > 0 && subtotal < 350 ? 40 : 0; // Free delivery over ₹350
  const discount = appliedPromo ? Math.min(appliedPromo.discount, subtotal) : 0;
  const total = Math.max(0, subtotal + gst + deliveryFee - discount);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        gst,
        deliveryFee,
        total,
        isCartOpen,
        setIsCartOpen,
        isReservationOpen,
        setIsReservationOpen,
        isOrderModalOpen,
        setIsOrderModalOpen,
        activeOrder,
        setActiveOrder,
        recentOrders,
        addPlacedOrder,
        toasts,
        showToast,
        removeToast,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
