import React, { useState } from 'react';
import { 
  QrCode, 
  Globe, 
  ShieldAlert, 
  Ticket, 
  Sparkles, 
  MapPin, 
  Search, 
  Menu,
  X,
  PhoneCall,
  ChevronDown
} from 'lucide-react';

export default function Navbar({ 
  spots, 
  activeSpot, 
  setActiveSpot, 
  currentLang, 
  setCurrentLang,
  onOpenQRScanner,
  onOpenSOS,
  onOpenTickets,
  onOpenChat,
  onGoHome
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredSpots = spots.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const languages = [
    { code: 'en', label: 'USD $ • English' },
    { code: 'hi', label: 'INR ₹ • हिंदी' },
    { code: 'fr', label: 'EUR € • Français' },
    { code: 'es', label: 'EUR € • Español' }
  ];

  return (
    <nav className="tr-navbar sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 z-50 py-3 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo - TourRadar Style */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onGoHome}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/20">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-black text-xl tracking-tight text-slate-900">
                Digital Tourist Guider
              </span>
              <span className="bg-sky-100 text-sky-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-sky-200">
                .com
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden md:block">
              QR-Powered Heritage & Temple Smart Assistant
            </p>
          </div>
        </div>

        {/* Search Bar - TourRadar Style ("Where to next?") */}
        <div className="relative flex-1 max-w-lg hidden lg:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-sky-600" />
            <input
              type="text"
              placeholder="Search spots, temples, monuments, cities... (e.g. Taj Mahal)"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all shadow-inner"
            />
          </div>

          {/* Search Dropdown */}
          {showSearchDropdown && searchQuery && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-72 overflow-y-auto">
              {filteredSpots.length > 0 ? (
                filteredSpots.map(s => (
                  <div
                    key={s.id}
                    onClick={() => {
                      setActiveSpot(s);
                      setSearchQuery('');
                      setShowSearchDropdown(false);
                    }}
                    className="p-3 hover:bg-sky-50 cursor-pointer flex items-center justify-between border-b border-slate-100 last:border-0 transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{s.name}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-sky-600" /> {s.location}
                      </div>
                    </div>
                    <span className="text-[10px] bg-slate-100 font-semibold text-slate-700 px-2 py-1 rounded-full border border-slate-200">
                      {s.category}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-4 text-xs text-slate-500 text-center">
                  No spots found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>

        {/* Header Action Navigation */}
        <div className="hidden lg:flex items-center gap-3">
          
          {/* Scan QR Button */}
          <button
            onClick={onOpenQRScanner}
            className="flex items-center gap-1.5 px-3 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl text-xs font-bold transition-all"
            title="Scan physical spot QR code"
          >
            <QrCode className="w-4 h-4 text-sky-600" />
            <span>Scan Spot QR</span>
          </button>

          {/* AI GuideBot */}
          <button
            onClick={onOpenChat}
            className="flex items-center gap-1.5 px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold transition-all"
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>AI Assistant</span>
          </button>

          {/* Book Tickets */}
          <button
            onClick={onOpenTickets}
            className="tr-btn-amber text-xs py-2 px-4"
          >
            <Ticket className="w-4 h-4" />
            <span>Book Tickets</span>
          </button>

          {/* Currency / Language Selector */}
          <div className="relative flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="bg-transparent text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer"
            >
              {languages.map(l => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>

          {/* SOS Panic Button */}
          <button
            onClick={onOpenSOS}
            className="flex items-center gap-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs sos-pulse-btn transition-all"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>SOS</span>
          </button>
        </div>

        {/* Mobile Navbar Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenQRScanner}
            className="p-2 bg-sky-100 text-sky-700 rounded-xl text-xs font-bold border border-sky-200"
          >
            <QrCode className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenSOS}
            className="p-2 bg-rose-600 text-white rounded-xl text-xs font-bold"
          >
            <ShieldAlert className="w-5 h-5" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-slate-100 text-slate-800 rounded-xl border border-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-4 bg-slate-50 border-t border-slate-200 rounded-2xl flex flex-col gap-3 shadow-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search spots..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => { onOpenQRScanner(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 p-2.5 bg-sky-100 text-sky-800 rounded-xl text-xs font-bold"
            >
              <QrCode className="w-4 h-4" /> Scan Spot QR
            </button>
            <button
              onClick={() => { onOpenChat(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 p-2.5 bg-purple-100 text-purple-800 rounded-xl text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" /> AI Chatbot
            </button>
            <button
              onClick={() => { onOpenTickets(); setMobileMenuOpen(false); }}
              className="col-span-2 flex items-center justify-center gap-2 p-2.5 bg-amber-500 text-white font-bold rounded-xl text-xs shadow-md"
            >
              <Ticket className="w-4 h-4" /> Book Monument Tickets
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
