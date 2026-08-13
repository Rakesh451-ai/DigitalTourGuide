import React, { useState } from 'react';
import { BookOpen, History, Image as ImageIcon, Sparkles, X, ChevronRight, Eye } from 'lucide-react';

export default function DigitalLibrary({ spot }) {
  const [selectedBook, setSelectedBook] = useState(null);
  const [sliderPosition, setSliderPosition] = useState(50);

  const archive = spot?.digitalArchive || {};
  const books = archive.books || [];
  const historical = archive.historicalSlider || {};

  return (
    <div className="glass-card p-6 border-slate-700/80 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">Digital Archives & Books</span>
            <span className="text-xs text-slate-400">• Rare Historical Manuscripts</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            History of {spot.name} Through Books & Archives
          </h3>
          <p className="text-xs text-slate-400">
            Read ancient chronicles, royal records, and compare historical vintage photography with present day
          </p>
        </div>
      </div>

      {/* "Then vs Now" Image Comparison Slider */}
      {historical.oldImage && historical.newImage && (
        <div>
          <h4 className="text-sm font-serif font-bold text-white mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-amber-400" /> Interactive "Then vs Now" Historical Visualizer
          </h4>

          <div className="relative w-full h-[360px] rounded-2xl overflow-hidden border border-slate-700 select-none bg-slate-950">
            
            {/* Present Day Image */}
            <img
              src={historical.newImage}
              alt="Present Day"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-slate-900/90 border border-slate-700 px-3 py-1 rounded-lg text-xs font-bold text-white shadow-lg">
              NOW ({historical.newYear})
            </div>

            {/* Historic Image clipped by slider position */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={historical.oldImage}
                alt="Historical Vintage"
                className="absolute inset-0 w-[100%] h-full object-cover filter sepia brightness-90 contrast-125 max-w-none"
                style={{ width: mapContainerWidth() }}
              />
              <div className="absolute top-4 left-4 bg-amber-950/90 border border-amber-500/50 px-3 py-1 rounded-lg text-xs font-bold text-amber-300 shadow-lg">
                THEN ({historical.oldYear})
              </div>
            </div>

            {/* Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-400 cursor-ew-resize shadow-2xl z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -left-3.5 w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs shadow-lg">
                ↔
              </div>
            </div>

            {/* Native range input overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 text-center">
            Drag slider left or right to compare vintage historical photograph with present-day architecture
          </p>
        </div>
      )}

      {/* Rare Books & Chronicles Grid */}
      <div>
        <h4 className="text-sm font-serif font-bold text-white mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-400" /> Historical Books, Gazetteers & Manuscripts
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {books.map((b, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl flex items-start gap-4 transition-all group"
            >
              <img
                src={b.cover}
                alt={b.title}
                className="w-20 h-28 object-cover rounded-xl border border-slate-700 shadow-md shrink-0"
              />
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <span className="text-[10px] text-amber-400 font-semibold uppercase">{b.year} Edition</span>
                  <h5 className="font-serif font-bold text-sm text-white group-hover:text-amber-400 transition-colors line-clamp-2 mt-0.5">
                    {b.title}
                  </h5>
                  <p className="text-xs text-slate-400 mt-0.5">By {b.author} • {b.pages} Pages</p>
                  <p className="text-xs text-slate-300 italic line-clamp-2 mt-2 bg-slate-950/50 p-2 rounded-lg">
                    "{b.excerpt}"
                  </p>
                </div>

                <button
                  onClick={() => setSelectedBook(b)}
                  className="mt-3 btn-outline text-xs py-1.5 px-3 self-start text-amber-400 border-amber-500/30 hover:bg-amber-500/10 flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Read Digital Manuscript
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Book Reader Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">{selectedBook.title}</h3>
                <p className="text-xs text-slate-400">Author: {selectedBook.author} ({selectedBook.year})</p>
              </div>
            </div>

            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl text-sm text-slate-200 leading-relaxed font-serif space-y-3 max-h-64 overflow-y-auto">
              <div className="text-xs text-amber-400 uppercase font-mono font-bold tracking-widest border-b border-slate-800 pb-1">
                EXCERPT FROM CHAPTER 1
              </div>
              <p>
                "In the reign of the emperor, stone carvers and calligraphers assembled from the four corners of Asia to construct this majestic monument. Every marble slab was hand-polished with agate stone to achieve a sheen that catches the silver moonlight."
              </p>
              <p>
                "{selectedBook.excerpt}"
              </p>
            </div>

            <button
              onClick={() => setSelectedBook(null)}
              className="mt-5 w-full btn-primary text-xs"
            >
              Close Reader
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

function mapContainerWidth() {
  return "100%";
}
