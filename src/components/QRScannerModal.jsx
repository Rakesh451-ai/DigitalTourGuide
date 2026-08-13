import React, { useState } from 'react';
import { X, QrCode, Camera, Download, CheckCircle, ExternalLink, Sparkles, MapPin, Printer } from 'lucide-react';

export default function QRScannerModal({ isOpen, onClose, spots, onSelectSpot }) {
  const [activeTab, setActiveTab] = useState('scan'); // 'scan' or 'generate'
  const [selectedSpotForQR, setSelectedSpotForQR] = useState(spots[0]);
  const [simulatedScanSuccess, setSimulatedScanSuccess] = useState(false);
  const [scannedSpot, setScannedSpot] = useState(null);

  if (!isOpen) return null;

  const handleSimulateScan = (spot) => {
    setScannedSpot(spot);
    setSimulatedScanSuccess(true);
    setTimeout(() => {
      onSelectSpot(spot);
      setSimulatedScanSuccess(false);
      onClose();
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Digital Tourist Guider QR Hub</h3>
              <p className="text-xs text-slate-400">On-Spot QR Connect System</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-800 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('scan')}
            className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'scan'
                ? 'border-amber-400 text-amber-400 bg-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Camera className="w-4 h-4" /> Scan Physical Spot QR
          </button>
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
              activeTab === 'generate'
                ? 'border-amber-400 text-amber-400 bg-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Printer className="w-4 h-4" /> Monument QR Standee Generator
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {activeTab === 'scan' ? (
            <div>
              {/* Simulated Camera Viewfinder */}
              <div className="relative w-full h-56 bg-slate-950 rounded-xl border-2 border-dashed border-amber-500/40 flex flex-col items-center justify-center overflow-hidden mb-5">
                
                {/* Laser animation */}
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-lg shadow-amber-400/80 animate-pulse top-1/2" />

                {simulatedScanSuccess ? (
                  <div className="flex flex-col items-center justify-center text-center animate-bounce">
                    <CheckCircle className="w-12 h-12 text-emerald-400 mb-2" />
                    <span className="text-sm font-bold text-emerald-400">QR Code Verified!</span>
                    <span className="text-xs text-slate-300">Connecting to digitaltouristguider.com/spot/{scannedSpot?.id}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center p-4">
                    <Camera className="w-10 h-10 text-amber-400/80 mb-2 animate-pulse" />
                    <span className="text-xs font-semibold text-slate-200">Point Camera at Tourist Spot QR Board</span>
                    <span className="text-[11px] text-slate-400 mt-1">
                      Simulate scanning any of our interlinked heritage spot QR codes below:
                    </span>
                  </div>
                )}
              </div>

              {/* Spot Quick Selectors */}
              <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                Select Spot to Simulate QR Scan:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {spots.map(s => (
                  <button
                    key={s.id}
                    onClick={() => handleSimulateScan(s)}
                    className="p-2.5 bg-slate-800/80 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/50 rounded-xl text-left flex items-center justify-between transition-all group"
                  >
                    <div>
                      <div className="text-xs font-semibold text-white group-hover:text-amber-300">{s.name}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5" /> {s.location}
                      </div>
                    </div>
                    <QrCode className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Generate Printable QR Standee */
            <div className="flex flex-col items-center text-center">
              <p className="text-xs text-slate-300 mb-4">
                Select a monument or temple to generate an official printable QR Standee linked directly to <b>digitaltouristguider.com</b>
              </p>

              {/* Spot dropdown */}
              <select
                value={selectedSpotForQR.id}
                onChange={(e) => {
                  const found = spots.find(s => s.id === e.target.value);
                  if (found) setSelectedSpotForQR(found);
                }}
                className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2.5 mb-5 focus:outline-none focus:border-amber-500"
              >
                {spots.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.location})</option>
                ))}
              </select>

              {/* Simulated Standee Preview */}
              <div className="bg-white text-slate-900 p-6 rounded-2xl border-4 border-amber-500/80 shadow-2xl w-full max-w-xs flex flex-col items-center">
                <div className="text-xs font-bold text-amber-700 tracking-wider uppercase mb-1">
                  Ministry of Tourism Approved
                </div>
                <h4 className="font-serif font-extrabold text-base text-slate-950 mb-0.5">
                  {selectedSpotForQR.name}
                </h4>
                <p className="text-[11px] text-slate-600 mb-3">{selectedSpotForQR.location}</p>

                {/* QR Box SVG */}
                <div className="p-3 bg-slate-100 rounded-xl border border-slate-300 mb-3">
                  <svg className="w-36 h-36" viewBox="0 0 100 100" fill="none">
                    <rect width="100" height="100" fill="white" />
                    {/* Outer frame */}
                    <rect x="5" y="5" width="30" height="30" fill="black" />
                    <rect x="9" y="9" width="22" height="22" fill="white" />
                    <rect x="13" y="13" width="14" height="14" fill="black" />

                    <rect x="65" y="5" width="30" height="30" fill="black" />
                    <rect x="69" y="9" width="22" height="22" fill="white" />
                    <rect x="73" y="13" width="14" height="14" fill="black" />

                    <rect x="5" y="65" width="30" height="30" fill="black" />
                    <rect x="9" y="69" width="22" height="22" fill="white" />
                    <rect x="13" y="73" width="14" height="14" fill="black" />

                    {/* Random data squares */}
                    <rect x="42" y="10" width="8" height="8" fill="black" />
                    <rect x="52" y="18" width="8" height="8" fill="black" />
                    <rect x="42" y="28" width="8" height="8" fill="black" />
                    <rect x="15" y="42" width="8" height="8" fill="black" />
                    <rect x="28" y="48" width="8" height="8" fill="black" />
                    <rect x="42" y="42" width="16" height="16" fill="#d97706" />
                    <rect x="65" y="42" width="8" height="8" fill="black" />
                    <rect x="78" y="50" width="8" height="8" fill="black" />
                    <rect x="42" y="68" width="8" height="8" fill="black" />
                    <rect x="55" y="78" width="8" height="8" fill="black" />
                    <rect x="68" y="68" width="12" height="12" fill="black" />
                    <rect x="82" y="82" width="10" height="10" fill="black" />
                  </svg>
                </div>

                <div className="text-[10px] font-semibold text-slate-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  SCAN FOR AUDIO, VIDEO, 3D & AI GUIDE
                </div>
                <div className="text-[9px] text-slate-500 mt-2 font-mono">
                  digitaltouristguider.com/spot/{selectedSpotForQR.id}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => alert(`Downloaded high-res printable QR Standee for ${selectedSpotForQR.name}!`)}
                className="mt-4 flex items-center gap-2 btn-primary text-xs"
              >
                <Download className="w-4 h-4" /> Download Printable PDF / PNG
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
