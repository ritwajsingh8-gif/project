import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Copy, ExternalLink, Navigation } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';
import { useCart } from '../context/CartContext';

export const ContactSection: React.FC = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    inquiryType: 'General Inquiry',
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(CAFE_INFO.address);
    showToast('Address copied to clipboard', 'info');
  };

  const validateForm = () => {
    const errs: { name?: string; email?: string; phone?: string; message?: string } = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Please enter a valid 10-digit number';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please type your message';
    } else if (formData.message.trim().length < 5) {
      errs.message = 'Message must be at least 5 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Thank you! Your message has been sent to our team.', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        inquiryType: 'General Inquiry',
      });
    }, 600);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6DA] text-xs font-bold text-[#8C5E3C] uppercase tracking-wider mb-3">
            Get in Touch
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#231710] tracking-tight">
            Visit Us or Drop a Message
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5446] leading-relaxed">
            Have questions about party hosting, catering, student perks, or feedback? We’d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address Card */}
            <div className="bg-white rounded-3xl p-6 border border-[#DFCBB5] shadow-xs space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#F5EFE6] text-[#8C5E3C] flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <button
                  onClick={copyAddress}
                  className="text-xs text-[#8C5E3C] hover:text-[#3D2619] font-semibold flex items-center gap-1 p-1.5 rounded-lg hover:bg-[#FAF7F2]"
                  title="Copy address"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#231710]">
                  Our Location
                </h3>
                <p className="text-sm text-[#554238] font-medium mt-1">
                  {CAFE_INFO.address}
                </p>
                <p className="text-xs text-[#7A6455] mt-1">
                  Landmark: {CAFE_INFO.landmark}
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=21+Rajpur+Road+Dehradun+Uttarakhand+248001"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C5E3C] hover:underline pt-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Phone & Email Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="bg-white rounded-3xl p-5 border border-[#DFCBB5] shadow-xs space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F5EFE6] text-[#8C5E3C] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-sm text-[#231710]">Phone</h4>
                <a
                  href={`tel:${CAFE_INFO.phone}`}
                  className="block text-xs font-semibold text-[#8C5E3C] hover:underline"
                >
                  {CAFE_INFO.phone}
                </a>
                <p className="text-[11px] text-[#7A6455]">Direct table & order desk</p>
              </div>

              {/* Email */}
              <div className="bg-white rounded-3xl p-5 border border-[#DFCBB5] shadow-xs space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F5EFE6] text-[#8C5E3C] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-sm text-[#231710]">Email</h4>
                <a
                  href={`mailto:${CAFE_INFO.email}`}
                  className="block text-xs font-semibold text-[#8C5E3C] hover:underline truncate"
                >
                  {CAFE_INFO.email}
                </a>
                <p className="text-[11px] text-[#7A6455]">Inquiries & feedback</p>
              </div>
            </div>

            {/* Opening Hours & Pricing */}
            <div className="bg-[#3D2619] rounded-3xl p-6 text-white space-y-3 shadow-md">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#D4A373]" />
                <h4 className="font-display font-bold text-base text-white">Opening Hours</h4>
              </div>

              <div className="space-y-1.5 text-xs text-[#EAD8C0]">
                <div className="flex justify-between pb-1 border-b border-white/10">
                  <span>Monday – Sunday:</span>
                  <span className="font-bold text-white">9:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span>Average Cost:</span>
                  <span className="font-bold text-[#D4A373]">{CAFE_INFO.averagePrice}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Open today for Dine-in, Takeaway & Delivery
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Working Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#DFCBB5] shadow-sm">
            <div className="mb-6">
              <span className="text-xs uppercase font-bold tracking-wider text-[#8C5E3C]">Send a Message</span>
              <h3 className="font-display text-2xl font-bold text-[#231710] mt-1">
                Contact Form
              </h3>
              <p className="text-xs sm:text-sm text-[#6B5446] mt-1">
                Fill out the fields below and our café manager will respond within a few hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-display text-2xl font-bold text-[#231710]">
                  Message Received!
                </h4>
                <p className="text-sm text-[#6B5446] max-w-md mx-auto">
                  Thank you for reaching out to Brew & Bite. We have received your inquiry and will connect back shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#3D2619] text-white text-xs font-semibold hover:bg-[#2B1B12] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                      Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Aman Negi"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-[#FAF7F2] focus:bg-white text-[#3D2619] focus:outline-none focus:ring-2 ${
                        errors.name ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                      Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. aman@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-[#FAF7F2] focus:bg-white text-[#3D2619] focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                      Phone Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl border bg-[#FAF7F2] focus:bg-white text-[#3D2619] focus:outline-none focus:ring-2 ${
                        errors.phone ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Subject selector */}
                  <div>
                    <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                      Subject / Topic
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#D5C4AF] bg-[#FAF7F2] text-[#3D2619] font-medium focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Event / Birthday Booking">Private Event / Birthday Booking</option>
                      <option value="Feedback / Suggestions">Feedback & Suggestions</option>
                      <option value="Bulk Order Catering">Bulk Order / Office Catering</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-[#3D2619] mb-1.5">
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you need, any special dietary requests, or questions..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={`w-full text-xs sm:text-sm p-3.5 rounded-xl border bg-[#FAF7F2] focus:bg-white text-[#3D2619] focus:outline-none focus:ring-2 ${
                      errors.message ? 'border-rose-500 ring-rose-200 ring-2' : 'border-[#D5C4AF] focus:ring-[#8C5E3C]'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#3D2619] text-white font-bold text-sm hover:bg-[#25170F] active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#D4A373]" />
                      <span>Submit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
