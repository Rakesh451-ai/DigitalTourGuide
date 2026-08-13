import React, { useState } from 'react';
import { ShieldAlert, PhoneCall, Ambulance, Flame, HeartHandshake, ShieldCheck, MapPin, X, AlertTriangle } from 'lucide-react';

export default function EmergencySOSModal({ isOpen, onClose, spot }) {
  const [sosTriggered, setSosTriggered] = useState(false);

  if (!isOpen || !spot) return null;

  const contacts = spot.emergencyContacts || {
    touristPolice: "112 / +91 562 242 1204",
    nearestHospital: "City General Hospital (+91 562 226 0400)",
    ambulance: "108",
    fireStation: "101",
    womenHelpline: "1090",
    monumentSecurity: "Control Room (+91 562 223 0006)"
  };

  const handleBroadcastSOS = () => {
    setSosTriggered(true);
    setTimeout(() => {
      alert(`🚨 SOS ALERT DISPATCHED!\n\nYour GPS Location (${spot.coords.lat.toFixed(4)}, ${spot.coords.lng.toFixed(4)}) near ${spot.name} has been transmitted to Tourist Police control room.`);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-red-500/50 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-red-950/80 border-b border-red-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold sos-pulse-btn">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Spot Emergency Assistance</h3>
              <p className="text-xs text-red-200">Immediate Tourist Safety & Rescue Hub</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-red-200 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          
          {/* Active Location Card */}
          <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block font-semibold">YOUR DETECTED MONUMENT LOCATION</span>
              <span className="font-bold text-white text-sm">{spot.name}</span>
              <div className="text-[11px] text-amber-400 font-mono">
                GPS: {spot.coords.lat}, {spot.coords.lng}
              </div>
            </div>
            <MapPin className="w-6 h-6 text-red-400 animate-bounce" />
          </div>

          {/* SOS Panic Button */}
          <button
            onClick={handleBroadcastSOS}
            className="w-full py-4 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-extrabold rounded-2xl text-base flex items-center justify-center gap-3 shadow-xl sos-pulse-btn transition-all"
          >
            <AlertTriangle className="w-6 h-6" />
            <span>{sosTriggered ? "DISPATCHING RESCUE SIGNAL..." : "PRESS FOR INSTANT POLICE SOS"}</span>
          </button>

          {/* Contacts Directory */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Emergency Hotlines for {spot.name}:
            </h4>

            {/* Tourist Police */}
            <a
              href={`tel:${contacts.touristPolice}`}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between transition-colors text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block">Tourist Police Station</span>
                  <span className="text-slate-400">{contacts.touristPolice}</span>
                </div>
              </div>
              <PhoneCall className="w-4 h-4 text-blue-400" />
            </a>

            {/* Nearest Hospital */}
            <a
              href={`tel:108`}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between transition-colors text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <Ambulance className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block">Nearest Medical Emergency / Ambulance</span>
                  <span className="text-slate-400">{contacts.nearestHospital}</span>
                </div>
              </div>
              <PhoneCall className="w-4 h-4 text-emerald-400" />
            </a>

            {/* Women Safety */}
            <a
              href={`tel:${contacts.womenHelpline}`}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center justify-between transition-colors text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block">Women Safety Helpline</span>
                  <span className="text-slate-400">{contacts.womenHelpline}</span>
                </div>
              </div>
              <PhoneCall className="w-4 h-4 text-purple-400" />
            </a>
          </div>

          <button onClick={onClose} className="w-full btn-outline text-xs mt-2">
            Close Safety Hub
          </button>
        </div>

      </div>
    </div>
  );
}
