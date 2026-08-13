import React from 'react';
import { MapPin, Star, QrCode, Headphones, Eye, Ticket, ShieldCheck, ChevronRight, UserCheck } from 'lucide-react';

export default function SpotCard({ spot, isActive, onSelectSpot, onOpenQRScanner }) {
  const basePrice = spot.pricing?.indianAdult || 50;

  return (
    <div 
      className={`tr-card overflow-hidden flex flex-col justify-between group cursor-pointer border ${
        isActive ? 'ring-2 ring-sky-500 border-sky-400 shadow-xl' : 'border-slate-200'
      }`}
      onClick={() => onSelectSpot(spot)}
    >
      <div>
        {/* Spot Hero Image with TourRadar badges */}
        <div className="relative h-52 overflow-hidden bg-slate-900">
          <img
            src={spot.heroImage}
            alt={spot.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Dark Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="tr-badge tr-badge-amber">
              {spot.category}
            </span>
            {spot.isUnesco && (
              <span className="tr-badge tr-badge-brand">
                UNESCO World Heritage
              </span>
            )}
          </div>

          {/* Rating Tag */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-extrabold text-slate-900 shadow-md flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{spot.rating}</span>
            <span className="text-[10px] text-slate-500 font-normal">({spot.reviewsCount.toLocaleString()})</span>
          </div>

          {/* Scan QR Quick Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenQRScanner();
            }}
            className="absolute bottom-3 right-3 bg-sky-600 hover:bg-sky-500 text-white p-2 rounded-xl shadow-lg transition-transform hover:scale-110"
            title="Scan Spot QR Code"
          >
            <QrCode className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-1 text-xs text-sky-700 font-semibold mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{spot.location}</span>
          </div>

          <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">
            {spot.name}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
            {spot.tagline}
          </p>

          {/* Included Features Bar */}
          <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-600">
            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium flex items-center gap-1">
              <Headphones className="w-3 h-3 text-sky-600" /> Audio Guide
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium flex items-center gap-1">
              <Eye className="w-3 h-3 text-purple-600" /> 360° VR
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium flex items-center gap-1">
              <UserCheck className="w-3 h-3 text-emerald-600" /> Guides
            </span>
          </div>
        </div>
      </div>

      {/* Pricing & CTA Footer */}
      <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Entry Ticket From</span>
          <div className="text-base font-extrabold text-slate-950 font-serif">
            ₹{basePrice} <span className="text-xs font-sans font-normal text-slate-500">/ adult</span>
          </div>
        </div>

        <button className="tr-btn-primary text-xs py-2 px-4 group-hover:translate-x-1 transition-transform">
          <span>Explore Spot</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
