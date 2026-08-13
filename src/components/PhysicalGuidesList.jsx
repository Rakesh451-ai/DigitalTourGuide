import React, { useState } from 'react';
import { UserCheck, Star, Phone, MessageSquare, Shield, Award, Calendar, Clock, CheckCircle, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PhysicalGuidesList({ spot }) {
  const [selectedGuideForBooking, setSelectedGuideForBooking] = useState(null);
  const [bookingDate, setBookingDate] = useState('2026-08-14');
  const [bookingTime, setBookingTime] = useState('07:00 AM');
  const [guestCount, setGuestCount] = useState(2);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const guides = spot?.guides || [];

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setBookingConfirmed(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="glass-card p-6 border-slate-700/80">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-emerald">Verified Human Guides</span>
            <span className="text-xs text-slate-400">• Ministry of Tourism Approved</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            Book Certified Local Tour Guides for {spot.name}
          </h3>
          <p className="text-xs text-slate-400">
            Hire licensed local historians, call directly, or reserve private walkthroughs with 100% verified credentials
          </p>
        </div>
      </div>

      {/* Guides List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {guides.map(guide => (
          <div
            key={guide.id}
            className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 flex flex-col justify-between transition-all group"
          >
            <div>
              {/* Top info */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={guide.photo}
                  alt={guide.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500/50 shadow-md shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{guide.badge}</span>
                  </div>
                  <h4 className="font-serif font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
                    {guide.name}
                  </h4>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Lic. No: <span className="font-mono text-slate-300">{guide.licenseNo}</span> • Exp: {guide.experience}
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <p className="text-xs text-slate-300 leading-relaxed mb-4 bg-slate-950/50 p-3 rounded-xl border border-slate-800 italic">
                "{guide.bio}"
              </p>

              {/* Languages & Rating */}
              <div className="flex items-center justify-between text-xs text-slate-300 mb-4 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-slate-400 font-medium">Languages: </span>
                  <span className="font-semibold text-slate-200">{guide.languages.join(', ')}</span>
                </div>
                <div className="flex items-center gap-1 font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{guide.rating} ({guide.reviewsCount})</span>
                </div>
              </div>
            </div>

            {/* Price & Action buttons */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-xs text-slate-400">Rate:</span>
                <div className="text-base font-extrabold text-amber-400 font-serif">
                  ₹{guide.pricePerHour} <span className="text-xs font-sans text-slate-400">/ hour</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${guide.phone}`}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl border border-slate-700 transition-colors"
                  title="Call Guide Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  onClick={() => {
                    setSelectedGuideForBooking(guide);
                    setBookingConfirmed(false);
                  }}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Book Private Guide
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Guide Booking Modal */}
      {selectedGuideForBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 relative">
            
            <button
              onClick={() => setSelectedGuideForBooking(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {!bookingConfirmed ? (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={selectedGuideForBooking.photo}
                    alt={selectedGuideForBooking.name}
                    className="w-12 h-12 rounded-xl object-cover border border-amber-500"
                  />
                  <div>
                    <h3 className="font-serif font-bold text-lg text-white">
                      Reserve {selectedGuideForBooking.name}
                    </h3>
                    <p className="text-xs text-amber-400">₹{selectedGuideForBooking.pricePerHour}/hr • Govt. Licensed Guide</p>
                  </div>
                </div>

                <form onSubmit={handleConfirmBooking} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Visit Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Time Slot</label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="06:00 AM">06:00 AM (Sunrise Special)</option>
                      <option value="09:00 AM">09:00 AM (Morning Tour)</option>
                      <option value="02:00 PM">02:00 PM (Afternoon Expedition)</option>
                      <option value="05:30 PM">05:30 PM (Sunset & Light Show)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Number of Tourists</label>
                    <input
                      type="number"
                      min="1"
                      max="15"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total Estimated Fee (2 Hours):</span>
                    <span className="font-serif font-bold text-amber-400 text-sm">
                      ₹{selectedGuideForBooking.pricePerHour * 2}
                    </span>
                  </div>

                  <button type="submit" className="w-full btn-primary text-xs py-3">
                    Confirm Guide Booking
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle className="w-14 h-14 text-emerald-400 mx-auto mb-3 animate-bounce" />
                <h3 className="font-serif font-bold text-xl text-white">Guide Booking Confirmed!</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Your tour with <b>{selectedGuideForBooking.name}</b> is reserved for <b>{bookingDate}</b> at <b>{bookingTime}</b>.
                </p>
                <div className="mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-amber-400 font-mono">
                  Booking Ref: DTG-GUIDE-{(Math.random()*100000).toFixed(0)}
                </div>
                <button
                  onClick={() => setSelectedGuideForBooking(null)}
                  className="mt-5 w-full btn-primary text-xs"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
