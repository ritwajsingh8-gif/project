import React from 'react';
import { ArrowRight, ShoppingBag, Coffee, MapPin, Clock, Star, Sparkles, UtensilsCrossed, Calendar } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CAFE_INFO } from '../data/menu';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { setIsOrderModalOpen, setIsReservationOpen } = useCart();

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2]">
      {/* Decorative ambient elements */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#E8D8C3]/30 blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE6DA] border border-[#DFCBB5] text-xs font-semibold text-[#4A3427]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-[#8C5E3C]" />
              <span>21 Rajpur Road, Dehradun</span>
              <span className="text-[#A18875]">•</span>
              <span className="text-[#6D4C3D]">Open 9 AM – 10 PM</span>
            </div>

            {/* Main Headline from User Brief */}
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#8C5E3C] block">
                Café & Quick Bites in Uttarakhand
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#231710] tracking-tight leading-[1.12]">
                Fresh Brews. <br />
                <span className="italic font-normal text-[#8C5E3C]">Good Food.</span> <br />
                Great Vibes.
              </h1>
            </div>

            {/* Description from User Brief */}
            <p className="text-base sm:text-lg text-[#554238] leading-relaxed max-w-xl font-normal">
              Welcome to <strong>Brew & Bite</strong>, your neighbourhood café in Dehradun. Enjoy freshly brewed coffee, delicious snacks, desserts and a comfortable space to relax, study or catch up with friends.
            </p>

            {/* Key Value Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#4D3A2F] pt-1">
              <span className="px-3 py-1 bg-white/80 rounded-md border border-[#E8DFC8] flex items-center gap-1.5 shadow-2xs">
                <Coffee className="w-3.5 h-3.5 text-[#8C5E3C]" /> 100% Arabica Roasts
              </span>
              <span className="px-3 py-1 bg-white/80 rounded-md border border-[#E8DFC8] flex items-center gap-1.5 shadow-2xs">
                <UtensilsCrossed className="w-3.5 h-3.5 text-[#8C5E3C]" /> Avg ₹150–₹400 / person
              </span>
              <span className="px-3 py-1 bg-white/80 rounded-md border border-[#E8DFC8] flex items-center gap-1.5 shadow-2xs">
                <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" /> 4.9★ Local Favourite
              </span>
            </div>

            {/* Action Buttons from User Brief */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3D2619] text-white font-semibold text-sm sm:text-base hover:bg-[#2A1910] active:scale-[0.98] transition-all shadow-md group whitespace-nowrap shrink-0"
              >
                <span>View Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#8C5E3C] text-white font-semibold text-sm sm:text-base hover:bg-[#724B2F] active:scale-[0.98] transition-all shadow-md whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4 text-[#FDEBD0]" />
                <span>Order Now</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#D5C4AF] text-[#3D2619] font-semibold text-sm sm:text-base hover:bg-[#F3ECE0] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
              </button>

              <button
                onClick={() => setIsReservationOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 text-xs text-[#6B4426] hover:text-[#3D2619] font-medium underline underline-offset-4 decoration-[#CBB89D] py-1 px-2 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                Reserve a Table
              </button>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Artisan Coffee Image */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl aspect-[4/5] bg-[#3D2619]">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80"
                  alt="Brew and Bite Cafe Dehradun interior and freshly brewed coffee"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Image Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F140E]/85 via-transparent to-black/10" />

                {/* Floating Steam Visual Icon */}
                <div className="absolute top-4 right-4 bg-[#231710]/80 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl text-white flex items-center gap-2">
                  <div className="relative">
                    <Coffee className="w-5 h-5 text-[#D4A373]" />
                    <span className="absolute -top-2 left-1.5 w-1 h-2 bg-[#D4A373] rounded-full animate-steam" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide">Artisan Roastery</span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-[#EBE1D1] text-[#2C1D15]">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#7A6253] font-medium">Today’s Top Pick</p>
                      <h4 className="font-display font-bold text-sm sm:text-base text-[#2C1D15]">
                        Cold Coffee & Peri Peri Fries
                      </h4>
                    </div>
                    <span className="text-sm font-bold px-2.5 py-1 rounded-lg bg-[#F5EFE6] text-[#8C5E3C] border border-[#E3D1BE]">
                      ₹330
                    </span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#EFE6DA] flex items-center justify-between text-xs text-[#6B5446]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#8C5E3C]" /> Prep time: 8-10 mins
                    </span>
                    <button
                      onClick={() => onNavigate('menu')}
                      className="text-[#8C5E3C] font-semibold hover:underline flex items-center gap-0.5"
                    >
                      Order combo →
                    </button>
                  </div>
                </div>

              </div>

              {/* Floating Review Badge */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#DFCBB5] shadow-xl items-center gap-3 z-20">
                <div className="w-10 h-10 rounded-full bg-[#3D2619] text-[#D4A373] flex items-center justify-center font-display font-bold text-sm">
                  4.9
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-[#2C1D15]">500+ Happy Guests</p>
                  <p className="text-[11px] text-[#7A6253]">Best café on Rajpur Road</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
