import React from 'react';
import { GraduationCap, Users, Briefcase, BookOpen, Sparkles, CheckCircle2, Heart, Leaf, Smile, Award } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

export const AboutSection: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="w-6 h-6 text-[#8C5E3C]" />,
    Users: <Users className="w-6 h-6 text-[#8C5E3C]" />,
    Briefcase: <Briefcase className="w-6 h-6 text-[#8C5E3C]" />,
    BookOpen: <BookOpen className="w-6 h-6 text-[#8C5E3C]" />,
    Sparkles: <Sparkles className="w-6 h-6 text-[#8C5E3C]" />,
  };

  const valueIcons = [
    <Leaf key="leaf" className="w-5 h-5 text-emerald-600" />,
    <Smile key="smile" className="w-5 h-5 text-amber-600" />,
    <Heart key="heart" className="w-5 h-5 text-rose-600" />,
    <Award key="award" className="w-5 h-5 text-amber-700" />,
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-[#F5EFE6] relative overflow-hidden">
      
      {/* Decorative subtle ambient graphic */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8DCcb]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8DCcb]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 md:mb-20">
          
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8DFC8] text-xs font-bold text-[#8C5E3C] uppercase tracking-wider">
              Our Story
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#231710] tracking-tight leading-tight">
              A Warm Neighbourhood Haven on Rajpur Road
            </h2>

            <p className="text-base sm:text-lg text-[#554238] leading-relaxed font-normal">
              <strong>Brew & Bite</strong> was created as a cosy neighbourhood café where people can enjoy good coffee, fresh food and a relaxed atmosphere.
            </p>

            <p className="text-sm sm:text-base text-[#6B5446] leading-relaxed">
              Nestled at 21 Rajpur Road in the foothills of the Doon Valley, we combine artisanal roasting traditions with hearty comfort food. Whether you need an early morning caffeine kick, a calm table for deep study, or a lively corner to laugh with friends, our doors are open 7 days a week.
            </p>

            {/* Quick stats / perks */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-white/90 rounded-2xl border border-[#DFCBB5] text-center">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#3D2619]">100%</p>
                <p className="text-[11px] font-medium text-[#7A6455]">Arabica Beans</p>
              </div>
              <div className="p-3 bg-white/90 rounded-2xl border border-[#DFCBB5] text-center">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#3D2619]">300 Mbps</p>
                <p className="text-[11px] font-medium text-[#7A6455]">Fast Free WiFi</p>
              </div>
              <div className="p-3 bg-white/90 rounded-2xl border border-[#DFCBB5] text-center">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#3D2619]">9 AM–10 PM</p>
                <p className="text-[11px] font-medium text-[#7A6455]">Open All Days</p>
              </div>
            </div>
          </div>

          {/* Photo Collage of Ambience */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80"
                    alt="Brew and Bite cafe seating with warm light and wooden tables"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
                    alt="Barista brewing pour over coffee"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80"
                    alt="Cozy reading and study nook at Brew and Bite"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
                    alt="Freshly baked artisan croissant and coffee"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Section: Our Café is Designed For (5 key audiences from prompt) */}
        <div id="designed-for" className="mb-16 md:mb-20 pt-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8DFC8] text-xs font-bold text-[#8C5E3C] uppercase tracking-wider mb-2">
              Welcoming Everyone
            </div>
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#231710] tracking-tight">
              Our Café is Designed For
            </h3>
            <p className="text-xs sm:text-sm text-[#6B5446] mt-2">
              Every corner of Brew & Bite is crafted with intentional comfort, power accessibility, and relaxed acoustics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CAFE_INFO.designedFor.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#DFCBB5] shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center mb-4">
                    {iconMap[item.icon] || <Sparkles className="w-6 h-6 text-[#8C5E3C]" />}
                  </div>
                  <h4 className="font-display font-bold text-base text-[#231710] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#6B5446] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F1E9DD] flex items-center text-[11px] font-semibold text-[#8C5E3C]">
                  <span>Dedicated spaces & perks</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Our Values (From Prompt) */}
        <div className="bg-[#3D2619] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#8C5E3C]/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs uppercase tracking-widest text-[#D4A373] font-bold block mb-1">
                The Brew & Bite Promise
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Our Core Values
              </h3>
              <p className="text-xs sm:text-sm text-[#D8C7B8] mt-2">
                Fresh ingredients • Friendly service • Comfortable atmosphere • Customer satisfaction
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAFE_INFO.values.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 backdrop-blur-xs rounded-2xl p-5 border border-white/15 hover:bg-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-3">
                    {valueIcons[idx] || <CheckCircle2 className="w-5 h-5 text-[#D4A373]" />}
                  </div>
                  <h4 className="font-display font-bold text-base text-[#F5EFE6] mb-1.5">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#D8C7B8] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
