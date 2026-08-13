import React from 'react';
import { Search, MapPin, QrCode, Headphones, Eye, Ticket, ShieldCheck, Star, Sparkles, UserCheck } from 'lucide-react';

export default function HeroExplorer({ 
  spots, 
  onSelectSpot, 
  selectedCategory, 
  setSelectedCategory,
  onOpenQRScanner
}) {
  return (
    <div className="relative bg-gradient-to-b from-sky-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-12 overflow-hidden shadow-2xl border border-sky-900/50">
      
      {/* Subtle Background Backdrop Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        
        {/* Trust pill */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Official QR Smart Tourism Platform • Ministry Interlinked</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
          Explore India’s Heritage & Temples with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">On-Spot QR Connect</span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Scan QR codes at any monument turnstile or temple standee to instantly launch Audio Narration, 3D AR/VR Virtual Tours, AI Assistant, Local Guide Booking & Transparent Tickets.
        </p>

        {/* TourRadar Search Box Widget */}
        <div className="bg-white p-3 rounded-2xl sm:rounded-full shadow-2xl border border-slate-200 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3">
          
          {/* Destination Dropdown */}
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 sm:bg-transparent rounded-full flex-1 w-full text-slate-800">
            <MapPin className="w-5 h-5 text-sky-600 shrink-0" />
            <div className="text-left flex-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Destination Spot</span>
              <select
                onChange={(e) => {
                  const spot = spots.find(s => s.id === e.target.value);
                  if (spot) onSelectSpot(spot);
                }}
                className="w-full bg-transparent text-slate-900 font-bold text-xs sm:text-sm focus:outline-none cursor-pointer"
              >
                <option value="">Select a Heritage Site or Temple...</option>
                {spots.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.location})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Scan QR Action */}
          <button
            onClick={onOpenQRScanner}
            className="tr-btn-amber text-xs py-3 px-6 w-full sm:w-auto shrink-0 shadow-lg"
          >
            <QrCode className="w-4 h-4" /> Scan Physical Spot QR
          </button>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-full border border-white/15 text-slate-200 font-medium">
            <Headphones className="w-3.5 h-3.5 text-amber-400" /> Audio Narration
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-full border border-white/15 text-slate-200 font-medium">
            <Eye className="w-3.5 h-3.5 text-purple-400" /> 360° AR/VR Virtuality
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-full border border-white/15 text-slate-200 font-medium">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> Verified Guides
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-full border border-white/15 text-slate-200 font-medium">
            <Ticket className="w-3.5 h-3.5 text-sky-400" /> Transparent Pricing
          </span>
        </div>

        {/* Statistics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-slate-300 text-xs">
          <div>
            <div className="font-serif font-black text-xl text-amber-400">100+</div>
            <div className="text-[11px] text-slate-400">Interlinked Spots</div>
          </div>
          <div>
            <div className="font-serif font-black text-xl text-sky-400">4.9 / 5.0</div>
            <div className="text-[11px] text-slate-400">Tourist Review Rating</div>
          </div>
          <div>
            <div className="font-serif font-black text-xl text-emerald-400">100%</div>
            <div className="text-[11px] text-slate-400">Fee Transparency</div>
          </div>
          <div>
            <div className="font-serif font-black text-xl text-purple-400">24/7</div>
            <div className="text-[11px] text-slate-400">AI GuideBot Assistance</div>
          </div>
        </div>

      </div>
    </div>
  );
}
