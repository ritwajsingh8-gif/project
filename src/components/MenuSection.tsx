import React, { useState, useMemo } from 'react';
import { Coffee, Utensils, Pizza, Cake, Sparkles, Search, Plus, Check, SlidersHorizontal } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { CategoryType, MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { CustomizationModal } from './CustomizationModal';

export const MenuSection: React.FC = () => {
  const { cart, addToCart, setIsCartOpen } = useCart();
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [selectedItemForCustomize, setSelectedItemForCustomize] = useState<MenuItem | null>(null);

  const categories: { id: CategoryType; label: string; icon: React.ReactNode; count: number }[] = [
    {
      id: 'all',
      label: 'All Items',
      icon: <Sparkles className="w-4 h-4" />,
      count: MENU_ITEMS.length,
    },
    {
      id: 'coffee',
      label: 'Coffee',
      icon: <Coffee className="w-4 h-4" />,
      count: MENU_ITEMS.filter((i) => i.category === 'coffee').length,
    },
    {
      id: 'snacks',
      label: 'Snacks',
      icon: <Utensils className="w-4 h-4" />,
      count: MENU_ITEMS.filter((i) => i.category === 'snacks').length,
    },
    {
      id: 'quick-bites',
      label: 'Quick Bites',
      icon: <Pizza className="w-4 h-4" />,
      count: MENU_ITEMS.filter((i) => i.category === 'quick-bites').length,
    },
    {
      id: 'desserts',
      label: 'Desserts',
      icon: <Cake className="w-4 h-4" />,
      count: MENU_ITEMS.filter((i) => i.category === 'desserts').length,
    },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
      const matchesBestseller = onlyBestsellers ? (item.isPopular || item.isChefSpecial) : true;
      return matchesCat && matchesSearch && matchesBestseller;
    });
  }, [activeCategory, searchQuery, onlyBestsellers]);

  const getItemQuantityInCart = (itemId: string) => {
    const found = cart.find((ci) => ci.item.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6DA] text-xs font-bold text-[#8C5E3C] uppercase tracking-wider mb-3">
            Handcrafted Menu
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#231710] tracking-tight">
            Artisan Brews & Savoury Bites
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5446] leading-relaxed">
            Freshly prepared with love on Rajpur Road. 100% pure Arabica roasts, crisp artisanal breads, and mouth-watering sweet treats.
          </p>
        </div>

        {/* Controls Bar: Categories & Search */}
        <div className="space-y-4 mb-10">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 shadow-2xs ${
                    isActive
                      ? 'bg-[#3D2619] text-[#FAF7F2] shadow-sm scale-102'
                      : 'bg-white border border-[#DFCBB5] text-[#554033] hover:bg-[#F3ECE0]'
                  }`}
                >
                  <span className={isActive ? 'text-[#D4A373]' : 'text-[#8C5E3C]'}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                  <span className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-[#553928] text-white' : 'bg-[#EFE6DA] text-[#6D5344]'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Quick Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto pt-2">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#8C5E3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search coffee, pizza, pasta, fries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-[#D5C4AF] bg-white text-[#2B1B12] placeholder-[#9E8877] focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C5E3C] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => setOnlyBestsellers(!onlyBestsellers)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap ${
                  onlyBestsellers
                    ? 'bg-[#8C5E3C] border-[#8C5E3C] text-white'
                    : 'bg-white border-[#D5C4AF] text-[#554033] hover:bg-[#F3ECE0]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Chef’s Specials & Bestsellers Only</span>
              </button>
            </div>

          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#DFCBB5] max-w-md mx-auto p-6">
            <Coffee className="w-10 h-10 text-[#A18875] mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-[#3D2619]">No menu items found</h3>
            <p className="text-xs text-[#7A6455] mt-1">
              Try adjusting your search query or switching to another category.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setOnlyBestsellers(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#3D2619] text-white text-xs font-semibold hover:bg-[#2B1B12]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredItems.map((item) => {
              const qtyInCart = getItemQuantityInCart(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8DFC8] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
                >
                  {/* Image banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#3D2619]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {/* Category tag */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#FAF7F2]/95 text-[#3D2619] backdrop-blur-xs border border-[#DFCBB5] shadow-xs uppercase tracking-wider">
                      {item.category.replace('-', ' ')}
                    </span>

                    {/* Special badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                      {item.isPopular && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-black shadow-xs">
                          ★ Popular
                        </span>
                      )}
                      {item.isChefSpecial && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#8C5E3C] text-white shadow-xs">
                          Chef’s Pick
                        </span>
                      )}
                    </div>

                    {/* Prep time badge */}
                    {item.preparationTime && (
                      <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                        ⏱ {item.preparationTime}
                      </span>
                    )}

                    {/* Pure Veg indicator */}
                    {item.isVegetarian && (
                      <span className="absolute bottom-3 right-3 w-4 h-4 rounded-sm border border-emerald-600 bg-white flex items-center justify-center shadow-xs" title="Vegetarian">
                        <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-lg font-bold text-[#2C1D15] group-hover:text-[#8C5E3C] transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-display text-lg font-extrabold text-[#8C5E3C] whitespace-nowrap">
                          ₹{item.price}
                        </span>
                      </div>

                      <p className="text-xs text-[#6B5446] leading-relaxed line-clamp-2 mb-3">
                        {item.description}
                      </p>

                      {/* Item Tags */}
                      {item.tags && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {item.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E8DFC8] text-[#7A6253] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="pt-3 border-t border-[#F1E9DD] flex items-center gap-2">
                      <button
                        onClick={() => setSelectedItemForCustomize(item)}
                        className="flex-1 py-2 px-3 rounded-xl border border-[#D5C4AF] bg-[#FAF7F2] text-[#4A3427] hover:bg-[#EFE6DA] text-xs font-semibold transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                      >
                        <span>Customize</span>
                      </button>

                      <button
                        onClick={() => addToCart(item, 1)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#3D2619] hover:bg-[#26160E] active:scale-95 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap"
                      >
                        {qtyInCart > 0 ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Add ({qtyInCart})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-[#D4A373]" />
                            <span>Add to Order</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Customization Modal */}
      <CustomizationModal
        item={selectedItemForCustomize}
        isOpen={Boolean(selectedItemForCustomize)}
        onClose={() => setSelectedItemForCustomize(null)}
      />
    </section>
  );
};
