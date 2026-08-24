import React, { useState } from 'react';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, MessageCircle, Heart, ArrowUp, Send, Check } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';
import { useCart } from '../context/CartContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { setIsReservationOpen, setIsOrderModalOpen, showToast } = useCart();
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !/\S+@\S+\.\S+/.test(emailInput)) {
      showToast('Please enter a valid email address', 'warning');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed! Use code FIRSTBREW for ₹50 off your first order.', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#241710] text-[#E5D7CA] pt-16 pb-12 border-t border-[#3D281D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Perks Banner */}
        <div className="bg-[#332015] rounded-3xl p-6 sm:p-8 mb-12 border border-[#4D3323] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
              Join the Brew & Bite Coffee Club
            </h4>
            <p className="text-xs sm:text-sm text-[#C4B1A0]">
              Get secret monsoon recipe drops, weekend live acoustic invites, and a ₹50 voucher.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-semibold">
              <Check className="w-4 h-4" />
              <span>You're subscribed! Use promo code <strong>FIRSTBREW</strong></span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 md:w-64 text-xs sm:text-sm p-3 rounded-xl bg-[#20130B] border border-[#523725] text-white placeholder-[#8A7566] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
              <button
                type="submit"
                className="py-3 px-5 rounded-xl bg-[#8C5E3C] hover:bg-[#A26D46] text-white font-bold text-xs sm:text-sm transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              >
                <span>Join</span>
                <Send className="w-3.5 h-3.5 text-[#D4A373]" />
              </button>
            </form>
          )}
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[#3D281D]">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#3D2619] border border-[#5E3A25] flex items-center justify-center text-[#D4A373]">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-bold text-white tracking-tight">
                {CAFE_INFO.name}
              </span>
            </div>

            <p className="text-sm font-serif italic text-[#D4A373]">
              "{CAFE_INFO.tagline}"
            </p>

            <p className="text-xs text-[#B5A190] leading-relaxed">
              Your neighbourhood artisan café in Dehradun. Serving freshly brewed coffees, grilled snacks, stone-baked pizzas, and decadent desserts in a cosy, aesthetic space.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={CAFE_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#332015] hover:bg-[#8C5E3C] text-[#E5D7CA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CAFE_INFO.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#332015] hover:bg-[#8C5E3C] text-[#E5D7CA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CAFE_INFO.social.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#332015] hover:bg-[#8C5E3C] text-[#E5D7CA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={CAFE_INFO.social.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#332015] hover:bg-[#25D366] text-[#E5D7CA] hover:text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#D4A373]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#C4B1A0]">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-white transition-colors"
                >
                  Explore Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('designed-for')}
                  className="hover:text-white transition-colors"
                >
                  Café Atmosphere
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact & Location
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsReservationOpen(true)}
                  className="text-[#D4A373] hover:underline font-semibold"
                >
                  Book a Table →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Opening Hours & Price */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#D4A373]">
              Opening Hours
            </h4>
            
            <div className="space-y-2 text-xs text-[#C4B1A0]">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#8C5E3C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Monday – Sunday</p>
                  <p className="text-[#A18875]">9:00 AM – 10:00 PM (All days)</p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#3D281D]">
                <p className="text-xs text-[#C4B1A0]">
                  Average Price: <strong className="text-white">{CAFE_INFO.averagePrice}</strong>
                </p>
                <p className="text-[11px] text-[#A18875] mt-0.5">
                  Dine-in, Takeaway & Online Orders available.
                </p>
              </div>
            </div>
          </div>

          {/* Col 4: Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#D4A373]">
              Contact Details
            </h4>

            <ul className="space-y-2.5 text-xs text-[#C4B1A0]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8C5E3C] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8C5E3C] shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-white transition-colors">
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8C5E3C] shrink-0" />
                <a href={`mailto:${CAFE_INFO.email}`} className="hover:text-white transition-colors truncate">
                  {CAFE_INFO.email}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#8C5E3C] hover:bg-[#724B2F] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Order Online Now</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A18875]">
          <p>© {new Date().getFullYear()} Brew & Bite Café. All rights reserved. Dehradun, Uttarakhand.</p>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#C4B1A0]">
              Crafted with <Heart className="w-3.5 h-3.5 fill-[#8C5E3C] text-[#8C5E3C]" /> for Doon Valley
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[#332015] hover:bg-[#452B1D] text-[#D4A373] hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
