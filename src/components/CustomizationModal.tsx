import React, { useState } from 'react';
import { X, Plus, Minus, Check, Sparkles } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { useCart } from '../context/CartContext';

interface CustomizationModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({ item, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [milkChoice, setMilkChoice] = useState('Standard Dairy');
  const [sweetness, setSweetness] = useState('Standard');
  const [extraCheese, setExtraCheese] = useState(false);
  const [extraShot, setExtraShot] = useState(false);
  const [notes, setNotes] = useState('');

  if (!isOpen || !item) return null;

  const isCoffee = item.category === 'coffee';
  const isSnackOrBite = item.category === 'snacks' || item.category === 'quick-bites';

  const extraCost = (extraCheese ? 30 : 0) + (extraShot ? 40 : 0);
  const finalPricePerUnit = item.price + extraCost;
  const totalPrice = finalPricePerUnit * quantity;

  const handleConfirm = () => {
    addToCart(item, quantity, {
      milkChoice: isCoffee ? milkChoice : undefined,
      sweetness: isCoffee ? sweetness : undefined,
      extraCheese: isSnackOrBite ? extraCheese : undefined,
      extraShot: isCoffee ? extraShot : undefined,
      notes: notes.trim() || undefined,
    });
    onClose();
    // Reset state
    setQuantity(1);
    setMilkChoice('Standard Dairy');
    setSweetness('Standard');
    setExtraCheese(false);
    setExtraShot(false);
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-[#FAF7F2] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E3D1BE] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div className="relative h-44 sm:h-52 bg-[#3D2619] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#20140D] via-[#20140D]/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#8C5E3C] text-white">
                {item.category.replace('-', ' ')}
              </span>
              {item.isChefSpecial && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-500/90 text-black flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Chef’s Special
                </span>
              )}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
              {item.name}
            </h3>
            <p className="text-sm font-semibold text-[#D4A373]">₹{item.price}</p>
          </div>
        </div>

        {/* Customization Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          <p className="text-xs sm:text-sm text-[#665245] leading-relaxed">
            {item.description}
          </p>

          {/* Coffee Specific Options */}
          {isCoffee && (
            <div className="space-y-4 pt-2 border-t border-[#E8DFC8]">
              <div>
                <label className="text-xs font-bold text-[#3D2619] uppercase tracking-wider block mb-2">
                  Milk Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Standard Dairy', 'Oat Milk (+₹30)', 'Almond Milk (+₹35)'].map((m) => {
                    const label = m.split(' ')[0];
                    const isSelected = milkChoice.startsWith(label);
                    return (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setMilkChoice(m)}
                        className={`text-xs p-2.5 rounded-xl border text-center font-medium transition-all ${
                          isSelected
                            ? 'border-[#8C5E3C] bg-[#EFE6DA] text-[#3D2619] font-bold shadow-xs'
                            : 'border-[#DFCBB5] bg-white text-[#5E493D] hover:bg-[#F7F2E8]'
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#3D2619] uppercase tracking-wider block mb-2">
                  Sweetness Level
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['No Sugar', 'Less Sweet', 'Standard', 'Extra Sweet'].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSweetness(s)}
                      className={`text-xs p-2 rounded-xl border text-center font-medium transition-all ${
                        sweetness === s
                          ? 'border-[#8C5E3C] bg-[#EFE6DA] text-[#3D2619] font-bold shadow-xs'
                          : 'border-[#DFCBB5] bg-white text-[#5E493D] hover:bg-[#F7F2E8]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label
                  onClick={() => setExtraShot(!extraShot)}
                  className="flex items-center justify-between p-3 rounded-xl border border-[#DFCBB5] bg-white cursor-pointer hover:bg-[#F7F2E8] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded flex items-center justify-center border ${extraShot ? 'bg-[#8C5E3C] border-[#8C5E3C] text-white' : 'border-[#9E8877]'}`}>
                      {extraShot && <Check className="w-3 h-3" />}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#3D2619]">Add Extra Espresso Shot</span>
                  </div>
                  <span className="text-xs font-bold text-[#8C5E3C]">+₹40</span>
                </label>
              </div>
            </div>
          )}

          {/* Snacks/Bites Options */}
          {isSnackOrBite && (
            <div className="space-y-3 pt-2 border-t border-[#E8DFC8]">
              <label
                onClick={() => setExtraCheese(!extraCheese)}
                className="flex items-center justify-between p-3 rounded-xl border border-[#DFCBB5] bg-white cursor-pointer hover:bg-[#F7F2E8] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border ${extraCheese ? 'bg-[#8C5E3C] border-[#8C5E3C] text-white' : 'border-[#9E8877]'}`}>
                    {extraCheese && <Check className="w-3 h-3" />}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#3D2619]">Add Extra Melted Cheese / Topping</span>
                </div>
                <span className="text-xs font-bold text-[#8C5E3C]">+₹30</span>
              </label>
            </div>
          )}

          {/* Custom Note */}
          <div>
            <label className="text-xs font-bold text-[#3D2619] uppercase tracking-wider block mb-1">
              Barista / Kitchen Note
            </label>
            <input
              type="text"
              placeholder="e.g. Extra hot, dip on the side, no oregano..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#D8C6B2] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C] text-[#3D2619]"
            />
          </div>

          {/* Quantity selector */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E8DFC8]">
            <span className="text-sm font-semibold text-[#3D2619]">Quantity:</span>
            <div className="flex items-center gap-3 bg-white border border-[#D8C6B2] rounded-xl px-3 py-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-lg bg-[#FAF7F2] text-[#3D2619] flex items-center justify-center hover:bg-[#EFE6DA] active:scale-95"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-bold text-sm text-[#3D2619]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-lg bg-[#FAF7F2] text-[#3D2619] flex items-center justify-center hover:bg-[#EFE6DA] active:scale-95"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-[#F1E8DC] border-t border-[#DFCBB5] flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#7A6253]">Total for item</p>
            <p className="font-display font-bold text-lg text-[#3D2619]">₹{totalPrice}</p>
          </div>

          <button
            onClick={handleConfirm}
            className="flex-1 max-w-[240px] py-3 px-5 rounded-xl bg-[#8C5E3C] text-white font-semibold text-sm hover:bg-[#724B2F] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Add to Order</span>
            <span>•</span>
            <span>₹{totalPrice}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
