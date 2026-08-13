import React, { useState } from 'react';
import { Ticket, X, CheckCircle, QrCode, Download, ShieldCheck, CreditCard, Sparkles, User, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TicketBookingModal({ isOpen, onClose, spot }) {
  const [visitorType, setVisitorType] = useState('indianAdult'); // 'indianAdult', 'foreignAdult', 'saarcAdult'
  const [ticketCount, setTicketCount] = useState(2);
  const [includeMausoleum, setIncludeMausoleum] = useState(true);
  const [includeFastTrack, setIncludeFastTrack] = useState(false);
  const [includeBatteryCar, setIncludeBatteryCar] = useState(true);
  const [includeAudioGuide, setIncludeAudioGuide] = useState(true);
  const [visitDate, setVisitDate] = useState('2026-08-14');
  const [visitTimeSlot, setVisitTimeSlot] = useState('06:00 AM - 09:00 AM');
  
  const [ticketIssued, setTicketIssued] = useState(false);
  const [ticketRef, setTicketRef] = useState('');

  if (!isOpen || !spot) return null;

  const pricing = spot.pricing || {
    indianAdult: 50,
    foreignAdult: 1100,
    saarcAdult: 540,
    mainMausoleumAddon: 200,
    fastTrackFee: 150,
    batteryCarFee: 30,
    audioGuideFee: 100,
    gstPercent: 18
  };

  const basePricePerPerson = pricing[visitorType] || pricing.indianAdult;
  const mausoleumAddon = includeMausoleum ? (pricing.mainMausoleumAddon || 0) : 0;
  const fastTrackAddon = includeFastTrack ? (pricing.fastTrackFee || 0) : 0;
  const batteryAddon = includeBatteryCar ? (pricing.batteryCarFee || 0) : 0;
  const audioAddon = includeAudioGuide ? (pricing.audioGuideFee || 0) : 0;

  const perPersonSubtotal = basePricePerPerson + mausoleumAddon + fastTrackAddon + batteryAddon + audioAddon;
  const rawSubtotal = perPersonSubtotal * ticketCount;
  const taxAmount = (rawSubtotal * (pricing.gstPercent || 18)) / 100;
  const grandTotal = Math.round(rawSubtotal + taxAmount);

  const handlePayAndGenerateTicket = (e) => {
    e.preventDefault();
    const ref = `DTG-ASI-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketRef(ref);
    setTicketIssued(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Ticket className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Transparent Ticket Booking Engine</h3>
              <p className="text-xs text-slate-400">Official ASI & Temple Trust Interlinked Entry Pass</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {!ticketIssued ? (
            <form onSubmit={handlePayAndGenerateTicket} className="space-y-5">
              
              {/* Monument Name */}
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-amber-400 font-semibold">SELECTED HERITAGE SITE</div>
                  <div className="font-serif font-bold text-base text-white">{spot.name}</div>
                  <div className="text-[11px] text-slate-400">{spot.location}</div>
                </div>
                <span className="badge badge-gold">Verified Interlink</span>
              </div>

              {/* Visitor Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Select Visitor Nationality / Category:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setVisitorType('indianAdult')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                      visitorType === 'indianAdult'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>Indian Citizen</div>
                    <div className="text-sm font-bold mt-1">₹{pricing.indianAdult}</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVisitorType('foreignAdult')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                      visitorType === 'foreignAdult'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>Foreigner</div>
                    <div className="text-sm font-bold mt-1">₹{pricing.foreignAdult}</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVisitorType('saarcAdult')}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                      visitorType === 'saarcAdult'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>SAARC / BIMSTEC</div>
                    <div className="text-sm font-bold mt-1">₹{pricing.saarcAdult}</div>
                  </button>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Date of Visit</label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Entry Slot</label>
                  <select
                    value={visitTimeSlot}
                    onChange={(e) => setVisitTimeSlot(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="06:00 AM - 09:00 AM">06:00 AM - 09:00 AM (Sunrise)</option>
                    <option value="09:00 AM - 12:00 PM">09:00 AM - 12:00 PM (Forenoon)</option>
                    <option value="12:00 PM - 03:00 PM">12:00 PM - 03:00 PM (Afternoon)</option>
                    <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM (Sunset)</option>
                  </select>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Number of Visitors</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                    className="w-9 h-9 bg-slate-800 border border-slate-700 text-white rounded-xl font-bold"
                  >
                    -
                  </button>
                  <span className="font-bold text-white text-base px-2">{ticketCount}</span>
                  <button
                    type="button"
                    onClick={() => setTicketCount(ticketCount + 1)}
                    className="w-9 h-9 bg-slate-800 border border-slate-700 text-white rounded-xl font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add-on Facilities */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Optional Value Add-ons:
                </label>
                <div className="space-y-2">
                  {pricing.mainMausoleumAddon > 0 && (
                    <label className="flex items-center justify-between p-2.5 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={includeMausoleum}
                          onChange={(e) => setIncludeMausoleum(e.target.checked)}
                          className="w-4 h-4 accent-amber-500"
                        />
                        <span className="text-xs text-slate-200">Main Mausoleum / Sanctum Entry Pass</span>
                      </div>
                      <span className="text-xs font-semibold text-amber-400">+₹{pricing.mainMausoleumAddon}</span>
                    </label>
                  )}

                  <label className="flex items-center justify-between p-2.5 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeFastTrack}
                        onChange={(e) => setIncludeFastTrack(e.target.checked)}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span className="text-xs text-slate-200">Fast-Track VIP Queue Access</span>
                    </div>
                    <span className="text-xs font-semibold text-amber-400">+₹{pricing.fastTrackFee}</span>
                  </label>

                  <label className="flex items-center justify-between p-2.5 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeBatteryCar}
                        onChange={(e) => setIncludeBatteryCar(e.target.checked)}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span className="text-xs text-slate-200">Electric Golf Cart Gate Shuttle</span>
                    </div>
                    <span className="text-xs font-semibold text-amber-400">+₹{pricing.batteryCarFee}</span>
                  </label>
                </div>
              </div>

              {/* 100% Price Breakdown Transparency Table */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30 text-xs space-y-1.5">
                <div className="font-semibold text-amber-400 border-b border-slate-800 pb-1 mb-2 flex items-center justify-between">
                  <span>ITEMIZED COST BREAKDOWN</span>
                  <span className="text-[10px] text-slate-400">100% Transparent</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Base Ticket ({ticketCount} x ₹{basePricePerPerson})</span>
                  <span>₹{basePricePerPerson * ticketCount}</span>
                </div>
                {includeMausoleum && (
                  <div className="flex justify-between text-slate-300">
                    <span>Sanctum Entry ({ticketCount} x ₹{mausoleumAddon})</span>
                    <span>₹{mausoleumAddon * ticketCount}</span>
                  </div>
                )}
                {includeFastTrack && (
                  <div className="flex justify-between text-slate-300">
                    <span>Fast Track Access ({ticketCount} x ₹{fastTrackAddon})</span>
                    <span>₹{fastTrackAddon * ticketCount}</span>
                  </div>
                )}
                {includeBatteryCar && (
                  <div className="flex justify-between text-slate-300">
                    <span>Electric Shuttle ({ticketCount} x ₹{batteryAddon})</span>
                    <span>₹{batteryAddon * ticketCount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800/60">
                  <span>GST ({pricing.gstPercent}%)</span>
                  <span>₹{taxAmount.toFixed(1)}</span>
                </div>
                <div className="flex justify-between font-serif font-extrabold text-white text-base pt-2 border-t border-slate-800">
                  <span>Grand Total Payable</span>
                  <span className="text-amber-400">₹{grandTotal}</span>
                </div>
              </div>

              <button type="submit" className="w-full btn-primary text-sm py-3.5 shadow-lg">
                <CreditCard className="w-4 h-4" /> Pay ₹{grandTotal} & Issue Digital E-Ticket
              </button>
            </form>
          ) : (
            /* Digital E-Ticket Result Card */
            <div className="space-y-4">
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-1 animate-bounce" />
                <h3 className="font-serif font-bold text-xl text-white">Digital E-Ticket Issued!</h3>
                <p className="text-xs text-slate-400">Valid for Turnstile Entry at Monument Gate</p>
              </div>

              {/* Printable E-Ticket Box */}
              <div className="e-ticket-card p-6 shadow-2xl relative">
                <div className="e-ticket-notch-left" />
                <div className="e-ticket-notch-right" />

                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
                  <div>
                    <div className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">
                      Digital Tourist Guider Interlinked Pass
                    </div>
                    <div className="font-serif font-black text-xl text-slate-900">{spot.name}</div>
                    <div className="text-xs text-slate-600">{spot.location}</div>
                  </div>
                  <div className="text-right">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">
                      CONFIRMED
                    </span>
                    <div className="text-[10px] text-slate-500 mt-1 font-mono">{ticketRef}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Date & Time</span>
                    <span className="font-semibold text-slate-800">{visitDate}</span>
                    <div className="text-[11px] text-slate-600">{visitTimeSlot}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Visitors & Type</span>
                    <span className="font-semibold text-slate-800">{ticketCount} Person(s)</span>
                    <div className="text-[11px] text-slate-600 uppercase">{visitorType}</div>
                  </div>
                </div>

                <div className="e-ticket-dashed" />

                {/* QR Code Barcode */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Paid Amount</div>
                    <div className="font-serif font-black text-lg text-slate-950">₹{grandTotal}</div>
                    <div className="text-[9px] text-slate-400">Includes ASI Fee & 18% GST</div>
                  </div>

                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <svg className="w-16 h-16" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="white" />
                      <rect x="10" y="10" width="30" height="30" fill="black" />
                      <rect x="14" y="14" width="22" height="22" fill="white" />
                      <rect x="18" y="18" width="14" height="14" fill="black" />

                      <rect x="60" y="10" width="30" height="30" fill="black" />
                      <rect x="64" y="14" width="22" height="22" fill="white" />
                      <rect x="68" y="18" width="14" height="14" fill="black" />

                      <rect x="10" y="60" width="30" height="30" fill="black" />
                      <rect x="14" y="64" width="22" height="22" fill="white" />
                      <rect x="18" y="68" width="14" height="14" fill="black" />

                      <rect x="45" y="45" width="15" height="15" fill="#d97706" />
                      <rect x="65" y="65" width="20" height="20" fill="black" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => alert(`Saved ticket PDF to device with reference ${ticketRef}`)}
                  className="flex-1 btn-primary text-xs py-2.5"
                >
                  <Download className="w-4 h-4" /> Download PDF E-Ticket
                </button>
                <button
                  onClick={() => setTicketIssued(false)}
                  className="btn-outline text-xs text-slate-300"
                >
                  Book Another
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
