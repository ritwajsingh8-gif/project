export type CategoryType = 'all' | 'coffee' | 'snacks' | 'quick-bites' | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'snacks' | 'quick-bites' | 'desserts';
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  isVegetarian?: boolean;
  preparationTime?: string;
  tags?: string[];
  customizable?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  customization?: {
    milkChoice?: string;
    sweetness?: string;
    extraCheese?: boolean;
    extraShot?: boolean;
    notes?: string;
  };
}

export interface OrderFormData {
  customerName: string;
  phone: string;
  email?: string;
  orderType: 'pickup' | 'delivery';
  address?: string;
  landmark?: string;
  specialInstructions: string;
  paymentMethod: 'cod' | 'upi' | 'card';
  appliedPromoCode?: string;
  discountAmount: number;
}

export interface PlacedOrder {
  orderId: string;
  timestamp: string;
  customerName: string;
  phone: string;
  orderType: 'pickup' | 'delivery';
  address?: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'received' | 'preparing' | 'ready' | 'delivered';
  estimatedTime: string;
  specialInstructions?: string;
}

export interface TableReservation {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'indoor-cosy' | 'study-corner' | 'garden-patio' | 'window-booth';
  specialOccasion?: string;
  requests?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  timestamp: string;
}
