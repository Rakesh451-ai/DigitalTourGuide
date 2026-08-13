import React, { useState } from 'react';
import { SPOTS_DATA, SPOT_CATEGORIES } from './data/spotsData';

import Navbar from './components/Navbar';
import HeroExplorer from './components/HeroExplorer';
import SpotCard from './components/SpotCard';
import SpotDetailView from './components/SpotDetailView';

import QRScannerModal from './components/QRScannerModal';
import TicketBookingModal from './components/TicketBookingModal';
import GuideBotChat from './components/GuideBotChat';
import EmergencySOSModal from './components/EmergencySOSModal';
import Footer from './components/Footer';

import { MapPin, Search, QrCode, Sparkles, Filter, ChevronRight, Home } from 'lucide-react';

export default function App() {
  const [spots] = useState(SPOTS_DATA);
  const [activeSpot, setActiveSpot] = useState(SPOTS_DATA[0]);
  const [viewMode, setViewMode] = useState('home'); // 'home' or 'detail'
  const [selectedCategory, setSelectedCategory] = useState("All Spots");
  const [currentLang, setCurrentLang] = useState("en");

  // Modals state
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isTicketsOpen, setIsTicketsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const filteredSpots = spots.filter(s => {
    if (selectedCategory === "All Spots") return true;
    if (selectedCategory === "UNESCO Heritage") return s.isUnesco;
    return s.category === selectedCategory || s.subCategory.includes(selectedCategory);
  });

  const handleSelectSpot = (spot) => {
    setActiveSpot(spot);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Top Sticky Navbar */}
      <Navbar
        spots={spots}
        activeSpot={activeSpot}
        setActiveSpot={handleSelectSpot}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onOpenQRScanner={() => setIsQRScannerOpen(true)}
        onOpenSOS={() => setIsSOSOpen(true)}
        onOpenTickets={() => setIsTicketsOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        onGoHome={() => setViewMode('home')}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8">
        
        {/* Breadcrumb Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('home')}
              className={`hover:text-sky-600 flex items-center gap-1 ${viewMode === 'home' ? 'text-sky-600 font-bold' : ''}`}
            >
              <Home className="w-3.5 h-3.5" /> Explorer Home
            </button>
            {viewMode === 'detail' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-800 font-bold">{activeSpot.name}</span>
              </>
            )}
          </div>

          {viewMode === 'detail' && (
            <button
              onClick={() => setViewMode('home')}
              className="text-xs text-sky-600 font-bold hover:underline"
            >
              ← Back to All Heritage Spots
            </button>
          )}
        </div>

        {/* View Switcher: Home Explorer vs Spot Detail */}
        {viewMode === 'home' ? (
          <div className="space-y-8">
            
            {/* TourRadar Style Hero Explorer */}
            <HeroExplorer
              spots={spots}
              onSelectSpot={handleSelectSpot}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onOpenQRScanner={() => setIsQRScannerOpen(true)}
            />

            {/* Category Filter Pills Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Filter Category:
                </span>
                {SPOT_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 font-semibold shrink-0">
                Showing <span className="font-extrabold text-slate-900">{filteredSpots.length}</span> Smart Tourist Spots
              </div>
            </div>

            {/* Spots Grid Layout (TourRadar Style Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpots.map(spot => (
                <SpotCard
                  key={spot.id}
                  spot={spot}
                  isActive={activeSpot.id === spot.id}
                  onSelectSpot={handleSelectSpot}
                  onOpenQRScanner={() => setIsQRScannerOpen(true)}
                />
              ))}
            </div>

          </div>
        ) : (
          /* Spot Detail View */
          <SpotDetailView
            spot={activeSpot}
            currentLang={currentLang}
            setCurrentLang={setCurrentLang}
            onOpenQRScanner={() => setIsQRScannerOpen(true)}
            onOpenSOS={() => setIsSOSOpen(true)}
            onOpenTickets={() => setIsTicketsOpen(true)}
            onOpenChat={() => setIsChatOpen(true)}
          />
        )}

      </main>

      {/* Footer */}
      <Footer spots={spots} onSelectSpot={handleSelectSpot} />

      {/* Global Modals */}
      <QRScannerModal
        isOpen={isQRScannerOpen}
        onClose={() => setIsQRScannerOpen(false)}
        spots={spots}
        onSelectSpot={(spot) => handleSelectSpot(spot)}
      />

      <EmergencySOSModal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        spot={activeSpot}
      />

      <TicketBookingModal
        isOpen={isTicketsOpen}
        onClose={() => setIsTicketsOpen(false)}
        spot={activeSpot}
      />

      {isChatOpen && (
        <GuideBotChat
          spot={activeSpot}
          isModalMode={true}
          onCloseModal={() => setIsChatOpen(false)}
        />
      )}

    </div>
  );
}
