import React, { useState } from 'react';
import AudioGuidePlayer from './AudioGuidePlayer';
import VR360Viewer from './VR360Viewer';
import MultilingualHistory from './MultilingualHistory';
import GuideBotChat from './GuideBotChat';
import PhysicalGuidesList from './PhysicalGuidesList';
import HotelsAndMap from './HotelsAndMap';
import RideHailingWidget from './RideHailingWidget';
import DigitalLibrary from './DigitalLibrary';
import TourItinerary from './TourItinerary';

import { 
  Headphones, 
  Eye, 
  BookOpen, 
  Sparkles, 
  UserCheck, 
  Hotel, 
  Ticket, 
  Car, 
  History, 
  Calendar, 
  ShieldAlert, 
  QrCode, 
  MapPin, 
  Star, 
  Share2, 
  Check, 
  ShieldCheck, 
  PhoneCall, 
  Clock,
  ChevronRight
} from 'lucide-react';

export default function SpotDetailView({ 
  spot, 
  currentLang, 
  setCurrentLang,
  onOpenQRScanner,
  onOpenSOS,
  onOpenTickets,
  onOpenChat
}) {
  const [activeTab, setActiveTab] = useState('audio');
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareSpot = () => {
    navigator.clipboard?.writeText(spot.qrCodeUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const basePrice = spot.pricing?.indianAdult || 50;

  return (
    <div className="space-y-6">
      
      {/* Spot Hero Header Banner */}
      <div className="tr-card overflow-hidden border border-slate-200 shadow-xl">
        <div className="relative h-80 sm:h-96 w-full bg-slate-900">
          <img
            src={spot.heroImage}
            alt={spot.name}
            className="w-full h-full object-cover brightness-90 filter contrast-105"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="tr-badge tr-badge-amber">{spot.category}</span>
              {spot.isUnesco && (
                <span className="tr-badge tr-badge-brand">UNESCO World Heritage</span>
              )}
            </div>

            <button
              onClick={handleShareSpot}
              className="bg-white/90 hover:bg-white text-slate-800 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-sky-600" />}
              <span>{copiedLink ? "Link Copied!" : "Share QR"}</span>
            </button>
          </div>

          {/* Title & Info */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold mb-1">
              <MapPin className="w-4 h-4" />
              <span>{spot.location} • {spot.subCategory}</span>
            </div>

            <h1 className="font-serif font-black text-2xl sm:text-4xl tracking-tight">
              {spot.name}
            </h1>

            <p className="text-slate-200 text-xs sm:text-sm mt-1 max-w-2xl font-medium line-clamp-2">
              "{spot.tagline}"
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-white/20 text-xs">
              <div className="flex items-center gap-1 font-extrabold text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{spot.rating} / 5.0 ({spot.reviewsCount.toLocaleString()} Tourist Reviews)</span>
              </div>
              <div className="text-slate-300">• Annual Visitors: <span className="font-bold text-white">{spot.totalVisitors}</span></div>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Section Navigation Tabs Bar (TourRadar Style) */}
      <div className="tr-sticky-tabs rounded-2xl overflow-x-auto no-scrollbar">
        <div className="flex items-center px-4">
          <button
            onClick={() => setActiveTab('audio')}
            className={`tr-tab-item ${activeTab === 'audio' ? 'active' : ''}`}
          >
            <Headphones className="w-4 h-4" /> Audio Guide
          </button>

          <button
            onClick={() => setActiveTab('vr')}
            className={`tr-tab-item ${activeTab === 'vr' ? 'active' : ''}`}
          >
            <Eye className="w-4 h-4" /> 360° VR Tour
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`tr-tab-item ${activeTab === 'history' ? 'active' : ''}`}
          >
            <BookOpen className="w-4 h-4" /> History & Rules
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`tr-tab-item ${activeTab === 'chat' ? 'active' : ''}`}
          >
            <Sparkles className="w-4 h-4" /> AI Assistant
          </button>

          <button
            onClick={() => setActiveTab('guides')}
            className={`tr-tab-item ${activeTab === 'guides' ? 'active' : ''}`}
          >
            <UserCheck className="w-4 h-4" /> Verified Guides
          </button>

          <button
            onClick={() => setActiveTab('hotels')}
            className={`tr-tab-item ${activeTab === 'hotels' ? 'active' : ''}`}
          >
            <Hotel className="w-4 h-4" /> Hotels & Map
          </button>

          <button
            onClick={() => setActiveTab('rides')}
            className={`tr-tab-item ${activeTab === 'rides' ? 'active' : ''}`}
          >
            <Car className="w-4 h-4" /> Rides (Ola/Uber)
          </button>

          <button
            onClick={() => setActiveTab('library')}
            className={`tr-tab-item ${activeTab === 'library' ? 'active' : ''}`}
          >
            <History className="w-4 h-4" /> Books Archive
          </button>

          <button
            onClick={() => setActiveTab('itinerary')}
            className={`tr-tab-item ${activeTab === 'itinerary' ? 'active' : ''}`}
          >
            <Calendar className="w-4 h-4" /> Tour Itinerary
          </button>
        </div>
      </div>

      {/* Main Two-Column TourRadar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Column (2/3 width) - Tab Content */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'audio' && (
            <AudioGuidePlayer spot={spot} currentLang={currentLang} />
          )}

          {activeTab === 'vr' && (
            <VR360Viewer spot={spot} />
          )}

          {activeTab === 'history' && (
            <MultilingualHistory
              spot={spot}
              currentLang={currentLang}
              setCurrentLang={setCurrentLang}
            />
          )}

          {activeTab === 'chat' && (
            <GuideBotChat spot={spot} />
          )}

          {activeTab === 'guides' && (
            <PhysicalGuidesList spot={spot} />
          )}

          {activeTab === 'hotels' && (
            <HotelsAndMap spot={spot} />
          )}

          {activeTab === 'rides' && (
            <RideHailingWidget spot={spot} />
          )}

          {activeTab === 'library' && (
            <DigitalLibrary spot={spot} />
          )}

          {activeTab === 'itinerary' && (
            <TourItinerary spot={spot} />
          )}
        </div>

        {/* Right Column (1/3 width) - TourRadar Sticky Action Panel */}
        <div className="sticky top-28 space-y-4">
          
          {/* Main Booking Box */}
          <div className="tr-card p-6 border-slate-200 shadow-xl space-y-4">
            
            <div className="border-b border-slate-100 pb-3">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Official Monument Entry Pass
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif font-black text-3xl text-slate-950">
                  ₹{basePrice}
                </span>
                <span className="text-xs text-slate-500 font-normal">/ person (100% Transparent Fee)</span>
              </div>
            </div>

            {/* Quick Benefits list */}
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Instant Turnstile QR Code Barcode</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Includes Audio Guide & Map Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Fast-Track & Battery Car Add-ons</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <button
              onClick={onOpenTickets}
              className="tr-btn-amber w-full text-sm py-3.5 shadow-lg"
            >
              <Ticket className="w-4 h-4" /> Book Monument Tickets
            </button>

            <button
              onClick={onOpenQRScanner}
              className="tr-btn-primary w-full text-xs py-3"
            >
              <QrCode className="w-4 h-4" /> Scan Spot QR Code
            </button>

            <button
              onClick={() => setActiveTab('guides')}
              className="tr-btn-outline w-full text-xs py-2.5 justify-center"
            >
              <UserCheck className="w-4 h-4 text-emerald-600" /> Book Certified Human Guide
            </button>

            {/* Emergency Button */}
            <button
              onClick={onOpenSOS}
              className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldAlert className="w-4 h-4 text-rose-600" /> Tourist Police SOS Hotline
            </button>

            {/* Trust Badges */}
            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Ministry of Tourism Approved
              </div>
              <div>• 256-Bit SSL Instant Ticket Guarantee</div>
              <div>• 24/7 Helpline: 1800-11-1363</div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
