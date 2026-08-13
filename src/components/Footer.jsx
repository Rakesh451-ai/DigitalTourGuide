import React from 'react';
import { QrCode, Shield, Heart, Globe, ExternalLink } from 'lucide-react';

export default function Footer({ spots, onSelectSpot }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 px-4 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
              <QrCode className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-lg text-white">Digital Tourist Guider</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-xs">
            Connecting tourists at heritage spots and temples across India through physical QR codes to instant audio narration, 3D AR/VR virtual tours, AI chatbot assistance, local guide booking, and interlinked rides.
          </p>
          <div className="text-[11px] text-amber-400 font-mono">digitaltouristguider.com</div>
        </div>

        {/* Col 2: Featured Spots */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm mb-3">Popular QR Heritage Spots</h4>
          <ul className="space-y-2">
            {spots.slice(0, 5).map(s => (
              <li key={s.id}>
                <button
                  onClick={() => onSelectSpot(s)}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  {s.name} ({s.state})
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Interlinked Partner Sites */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm mb-3">Interlinked Official Sites</h4>
          <ul className="space-y-2">
            <li>
              <a href="https://www.incredibleindia.org" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                Incredible India Official <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a href="https://asi.nic.in" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                Archaeological Survey of India (ASI) <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a href="https://uptourism.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                Uttar Pradesh Tourism <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a href="https://punjabtourism.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                Punjab Heritage & Tourism <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                IRCTC Tourism Trains <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Emergency & Support */}
        <div>
          <h4 className="font-serif font-bold text-white text-sm mb-3">24/7 Tourist Support</h4>
          <div className="space-y-2 text-xs">
            <div>National Tourist Helpline: <span className="font-bold text-white font-mono">1800-11-1363</span></div>
            <div>Emergency Disaster SOS: <span className="font-bold text-red-400 font-mono">112</span></div>
            <div>Email: <span className="text-slate-300">help@digitaltouristguider.com</span></div>
            <div className="pt-2 text-[11px] text-slate-500">
              Approved Smart Tourism Platform • Ministry of Culture & Tourism Interlink
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
        <div>© 2026 Digital Tourist Guider (digitaltouristguider.com). All rights reserved.</div>
        <div className="flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for Global Heritage Travelers
        </div>
      </div>
    </footer>
  );
}
