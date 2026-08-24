import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Calendar, Menu as MenuIcon, X, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CAFE_INFO } from '../data/menu';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const { totalItems, setIsCartOpen, setIsReservationOpen, setIsOrderModalOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'about', label: 'About Us' },
    { id: 'designed-for', label: 'Atmosphere' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8DFC8]/60 py-3'
          : 'bg-[#FAF7F2]/80 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Zone 1: Brand title */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E3C] rounded-lg group"
          >
            <div className="w-10 h-10 rounded-full bg-[#3D2619] text-[#EAD8C0] flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-200">
              <Coffee className="w-5 h-5 text-[#D4A373]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#2B1B12] whitespace-nowrap">
                Brew & Bite
              </span>
            </div>
          </button>

          {/* Zone 2: Nav links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#3D2619] text-[#FAF7F2]'
                      : 'text-[#4A3930] hover:text-[#1F140E] hover:bg-[#EFE6DA]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsReservationOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-full border border-[#CBB89D] text-[#3D2619] hover:bg-[#EFE6DA] transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-[#8C5E3C]" />
              <span>Book Table</span>
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-full bg-[#8C5E3C] text-white hover:bg-[#724B2F] active:scale-95 transition-all shadow-sm whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold bg-[#FAF7F2] text-[#724B2F] rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#3D2619] hover:bg-[#EFE6DA] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-2 border-t border-[#E8DFC8] flex flex-col gap-1 bg-[#FAF7F2] rounded-2xl p-3 shadow-lg">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E8DFC8]/60 px-2 text-xs text-[#7A6455]">
              <span className="flex items-center gap-1 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                Open 9:00 AM – 10:00 PM
              </span>
              <a href={`tel:${CAFE_INFO.phone}`} className="flex items-center gap-1 text-[#8C5E3C] font-semibold">
                <Phone className="w-3 h-3" />
                {CAFE_INFO.phone}
              </a>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#3D2619] text-[#FAF7F2]'
                    : 'text-[#4A3930] hover:bg-[#EFE6DA]'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-2 mt-2 border-t border-[#E8DFC8]/60 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsReservationOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-xl border border-[#CBB89D] text-[#3D2619] hover:bg-[#EFE6DA]"
              >
                <Calendar className="w-4 h-4 text-[#8C5E3C]" />
                Book a Table
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsOrderModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-xl bg-[#3D2619] text-white hover:bg-[#2B1B12]"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                Quick Online Order Form
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
