import React from 'react';
import { Sparkles, ShoppingBag, Percent, Gift, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/menu';

export const SpecialOffers: React.FC = () => {
  const { addToCart, showToast, setIsCartOpen } = useCart();

  const combos = [
    {
      id: 'combo-1',
      title: 'Monsoon Comfort Pairing',
      subtitle: 'Masala Maggi + Chilled Cold Coffee',
      price: 260,
      originalPrice: 290,
      badge: 'Bestseller Combo',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
      itemIds: ['s-6', 'c-4'],
    },
    {
      id: 'combo-2',
      title: 'Italian Feast Deal',
      subtitle: 'Margherita Pizza + Garlic Bread',
      price: 360,
      originalPrice: 400,
      badge: 'Save ₹40',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=500&q=80',
      itemIds: ['qb-1', 'qb-3'],
    },
    {
      id: 'combo-3',
      title: 'Sweet Tooth Delight',
      subtitle: 'Warm Brownie + Café Latte',
      price: 280,
      originalPrice: 310,
      badge: 'Barista Recommendation',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
      itemIds: ['d-1', 'c-3'],
    },
  ];

  const handleAddCombo = (combo: typeof combos[0]) => {
    combo.itemIds.forEach((id) => {
      const item = MENU_ITEMS.find((mi) => mi.id === id);
      if (item) {
        addToCart(item, 1);
      }
    });
    showToast(`Added ${combo.title} combo to order!`, 'success');
  };

  return (
    <section className="py-12 md:py-16 bg-[#FAF7F2] border-t border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6DA] text-xs font-bold text-[#8C5E3C] uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5 text-amber-600" /> Special Café Combos
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#231710]">
              Signature Pairings & Daily Deals
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#7A6455] max-w-md">
            Specially curated combinations for students, coffee enthusiasts, and foodies at discounted prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="bg-white rounded-3xl p-5 border border-[#DFCBB5] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-4 bg-[#3D2619]">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#3D2619]/90 text-white text-[11px] font-bold backdrop-blur-xs">
                    {combo.badge}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-[#231710] mb-1">
                  {combo.title}
                </h3>
                <p className="text-xs text-[#7A6455] mb-4">
                  {combo.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F1E9DD] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xl font-bold text-[#8C5E3C]">
                      ₹{combo.price}
                    </span>
                    <span className="text-xs text-[#A18875] line-through">
                      ₹{combo.originalPrice}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700">
                    Save ₹{combo.originalPrice - combo.price}
                  </span>
                </div>

                <button
                  onClick={() => handleAddCombo(combo)}
                  className="py-2.5 px-4 rounded-xl bg-[#3D2619] text-white font-semibold text-xs hover:bg-[#25170F] active:scale-95 transition-all flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>Add Combo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
