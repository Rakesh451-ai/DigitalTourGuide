import React, { useState } from 'react';
import { Eye, Maximize2, Info, Compass, Sparkles, X, ChevronRight } from 'lucide-react';

export default function VR360Viewer({ spot }) {
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [isFullVRMode, setIsFullVRMode] = useState(false);
  const [activeCameraAngle, setActiveCameraAngle] = useState('Front Courtyard');

  const hotspots = spot?.vrHotspots || [];

  return (
    <div className="glass-card p-6 border-purple-500/30 relative">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">AR / VR 3D Virtuality</span>
            <span className="text-xs text-purple-300 font-semibold">• 360° Photogrammetry Tour</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            3D Virtual Exploration: {spot.name}
          </h3>
          <p className="text-xs text-slate-400">
            Click on interactive glowing hotspots inside the 3D space to inspect architectural carvings & sanctums
          </p>
        </div>

        {/* VR Controls */}
        <div className="flex items-center gap-2">
          <select
            value={activeCameraAngle}
            onChange={(e) => setActiveCameraAngle(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="Front Courtyard">360° Panorama - Front View</option>
            <option value="Inner Sanctum">360° Panorama - Inner Sanctum</option>
            <option value="Aerial Drone View">360° Panorama - Aerial View</option>
          </select>

          <button
            onClick={() => setIsFullVRMode(!isFullVRMode)}
            className="p-2 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
            title="Toggle VR Fullscreen mode"
          >
            <Maximize2 className="w-4 h-4" />
            <span className="hidden sm:inline">VR Fullscreen</span>
          </button>
        </div>
      </div>

      {/* 360 Panorama Canvas Container */}
      <div 
        className={`relative w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 transition-all duration-300 ${
          isFullVRMode ? 'fixed inset-4 z-50 h-[calc(100vh-2rem)]' : 'h-[440px]'
        }`}
      >
        {/* Background Image Panorama */}
        <img
          src={spot.heroImage}
          alt={spot.name}
          className="w-full h-full object-cover brightness-90 filter contrast-105 transition-all transform hover:scale-105 duration-700"
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

        {/* VR Watermark & Compass */}
        <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white flex items-center gap-2">
          <Compass className="w-4 h-4 text-purple-400 animate-spin-slow" />
          <span className="font-semibold">360° Live View Mode</span>
          <span className="text-[10px] text-slate-400 font-mono">[{activeCameraAngle}]</span>
        </div>

        {/* Interactive Hotspots Overlay */}
        {hotspots.map((hs) => (
          <div
            key={hs.id}
            style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
            className="vr-hotspot-pin group"
            onClick={() => setSelectedHotspot(hs)}
          >
            <div className="vr-pin-circle">
              {hs.id}
            </div>

            {/* Hover Tooltip */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col items-center pointer-events-none z-20">
              <div className="bg-slate-900/95 border border-purple-500/50 text-white px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shadow-xl">
                {hs.title}
              </div>
              <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1 border-r border-b border-purple-500/50" />
            </div>
          </div>
        ))}

        {/* Instructions Overlay */}
        <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur border border-slate-700/80 rounded-xl px-3 py-1.5 text-[11px] text-slate-300 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          <span>Click numbered pins to inspect architecture</span>
        </div>
      </div>

      {/* Selected Hotspot Detail Modal */}
      {selectedHotspot && (
        <div className="mt-4 p-5 bg-slate-900/90 border border-purple-500/40 rounded-2xl flex flex-col sm:flex-row items-start justify-between gap-4 animate-fadeIn">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 font-bold text-lg shrink-0">
              {selectedHotspot.id}
            </div>
            <div>
              <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                Architectural Inspection Hotspot
              </div>
              <h4 className="font-serif font-bold text-lg text-white mt-0.5">
                {selectedHotspot.title}
              </h4>
              <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                {selectedHotspot.desc}
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedHotspot(null)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
}
