import React, { useState } from 'react';
import { BookOpen, Sparkles, Landmark, ShieldCheck, Clock, Shirt, Ban, Star, Globe } from 'lucide-react';

export default function MultilingualHistory({ spot, currentLang, setCurrentLang }) {
  const [activeSubTab, setActiveSubTab] = useState('history'); // 'history', 'spiritual', 'architecture', 'rules'

  // Extract translation based on current language or default to 'en'
  const textData = spot.multilingual?.[currentLang] || spot.multilingual?.en || {};

  return (
    <div className="glass-card p-6 border-slate-700/80">
      
      {/* Top Bar: Title & Language Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">Multilingual Knowledge Base</span>
            {spot.isUnesco && <span className="badge badge-unesco">UNESCO World Heritage</span>}
          </div>
          <h2 className="font-serif font-extrabold text-2xl text-white mt-1">
            {textData.title || spot.name}
          </h2>
          <p className="text-sm text-amber-400/90 font-medium italic mt-0.5">
            "{textData.tagline || spot.tagline}"
          </p>
        </div>

        {/* Language Selection Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700/80 p-1.5 rounded-2xl">
          <Globe className="w-4 h-4 text-amber-400 ml-1" />
          {[
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिंदी' },
            { code: 'fr', label: 'Français' },
            { code: 'es', label: 'Español' }
          ].map(lang => (
            <button
              key={lang.code}
              onClick={() => setCurrentLang(lang.code)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                currentLang === lang.code
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex border-b border-slate-800 mb-6 gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveSubTab('history')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'history'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" /> History & Origin
        </button>

        <button
          onClick={() => setActiveSubTab('spiritual')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'spiritual'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Spiritual & Cultural
        </button>

        <button
          onClick={() => setActiveSubTab('architecture')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'architecture'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Landmark className="w-4 h-4" /> Architectural Marvels
        </button>

        <button
          onClick={() => setActiveSubTab('rules')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'rules'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Rules & Timings
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="space-y-4">
        {activeSubTab === 'history' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                Overview & Historical Setting
              </h4>
              <p className={`text-slate-200 leading-relaxed text-sm ${currentLang === 'hi' ? 'font-hindi text-base' : ''}`}>
                {textData.overview}
              </p>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                Chronicles & Construction History
              </h4>
              <p className={`text-slate-300 leading-relaxed text-sm ${currentLang === 'hi' ? 'font-hindi text-base' : ''}`}>
                {textData.history}
              </p>
            </div>
          </div>
        )}

        {activeSubTab === 'spiritual' && (
          <div className="p-5 bg-slate-900/60 border border-amber-500/20 rounded-2xl animate-fadeIn space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <Sparkles className="w-5 h-5" />
              <h4 className="font-serif font-bold text-lg text-white">Spiritual & Cultural Legacy</h4>
            </div>
            <p className={`text-slate-200 leading-relaxed text-sm ${currentLang === 'hi' ? 'font-hindi text-base' : ''}`}>
              {textData.spiritual}
            </p>
          </div>
        )}

        {activeSubTab === 'architecture' && (
          <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-2xl animate-fadeIn space-y-3">
            <div className="flex items-center gap-2 text-amber-400">
              <Landmark className="w-5 h-5" />
              <h4 className="font-serif font-bold text-lg text-white">Engineering & Architectural Secrets</h4>
            </div>
            <p className={`text-slate-200 leading-relaxed text-sm ${currentLang === 'hi' ? 'font-hindi text-base' : ''}`}>
              {textData.architecture}
            </p>
          </div>
        )}

        {activeSubTab === 'rules' && textData.rules && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
            {/* Timings */}
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Visiting Hours</h5>
                <p className="text-sm font-semibold text-white mt-1">{textData.rules.timings}</p>
              </div>
            </div>

            {/* Dress Code */}
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
                <Shirt className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dress Code</h5>
                <p className="text-sm text-slate-200 mt-1">{textData.rules.dressCode}</p>
              </div>
            </div>

            {/* Prohibited Items */}
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
              <div className="p-2.5 bg-red-500/10 text-red-400 rounded-xl">
                <Ban className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prohibited Items</h5>
                <p className="text-sm text-slate-200 mt-1">{textData.rules.prohibitedItems}</p>
              </div>
            </div>

            {/* Best Time */}
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Best Time to Visit</h5>
                <p className="text-sm text-slate-200 mt-1">{textData.rules.bestTime}</p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
