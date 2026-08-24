import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, Users, CheckCircle2, Coffee, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { TableReservation } from '../types';

export const TableReservationModal: React.FC = () => {
  const { isReservationOpen, setIsReservationOpen, showToast } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('16:00');
  const [seatingArea, setSeatingArea] = useState<TableReservation['seatingArea']>('indoor-cosy');
  const [specialOccasion, setSpecialOccasion] = useState('');
  const [requests, setRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<TableReservation | null>(null);

  if (!isReservationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      showToast('Please fill in your name and phone number', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const booking: TableReservation = {
        id: 'RES-' + Math.floor(1000 + Math.random() * 9000),
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        guests: parseInt(guests) || 2,
        date,
        time,
        seatingArea,
        specialOccasion: specialOccasion.trim() || undefined,
        requests: requests.trim() || undefined,
      };

      setConfirmedBooking(booking);
      setIsSubmitting(false);
      showToast(`Table booked successfully! Booking #${booking.id}`, 'success');
    }, 500);
  };

  const handleClose = () => {
    setIsReservationOpen(false);
    setConfirmedBooking(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-[#FAF7F2] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#DFCBB5] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3D2619] text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#8C5E3C] text-white flex items-center justify-center">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#D4A373] font-bold">
                Table & Space Booking
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Reserve Your Spot
              </h3>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-xl font-bold text-[#3D2619]">Table Reserved!</h4>
            <p className="text-xs sm:text-sm text-[#6B5446] max-w-xs mx-auto">
              We look forward to welcoming you at 21 Rajpur Road, Dehradun.
            </p>

            <div className="p-4 rounded-2xl bg-[#EFE6DA] border border-[#DFCBB5] text-left text-xs space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-[#7A6455]">Booking ID:</span>
                <span className="font-bold text-[#3D2619]">#{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7A6455]">Name:</span>
                <span className="font-bold text-[#3D2619]">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7A6455]">Date & Time:</span>
                <span className="font-bold text-[#3D2619]">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7A6455]">Guests:</span>
                <span className="font-bold text-[#3D2619]">{confirmedBooking.guests} Person(s)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7A6455]">Seating Area:</span>
                <span className="font-bold uppercase text-[#8C5E3C]">{confirmedBooking.seatingArea.replace('-', ' ')}</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="mt-2 w-full py-3 px-5 rounded-xl bg-[#3D2619] text-white font-semibold text-sm hover:bg-[#25170F] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Rawat"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1">Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3-4 Persons</option>
                  <option value="5">5-6 Persons</option>
                  <option value="8">8+ Group</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D2619] mb-1">Time</label>
                <input
                  type="time"
                  min="09:00"
                  max="21:30"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D2619] mb-1.5">Seating Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'indoor-cosy', label: 'Indoor Lounge' },
                  { id: 'study-corner', label: 'Study Nook (Sockets)' },
                  { id: 'garden-patio', label: 'Veranda / Patio' },
                  { id: 'window-booth', label: 'Window View Booth' },
                ].map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => setSeatingArea(s.id as TableReservation['seatingArea'])}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-colors ${
                      seatingArea === s.id
                        ? 'bg-[#EFE6DA] border-[#8C5E3C] text-[#3D2619]'
                        : 'bg-white border-[#DFCBB5] text-[#6B5446] hover:bg-[#F7F2E8]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D2619] mb-1">Special Occasion or Notes</label>
              <input
                type="text"
                placeholder="e.g. Birthday celebration, study group, quiet corner..."
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-[#D5C4AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8C5E3C]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#3D2619] text-white font-bold text-sm hover:bg-[#25170F] active:scale-[0.99] transition-all shadow-md mt-2 flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Confirming reservation...' : 'Confirm Table Booking'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
