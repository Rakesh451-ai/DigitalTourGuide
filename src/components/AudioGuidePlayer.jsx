import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  Headphones, 
  Languages, 
  FastForward, 
  Sparkles,
  BookmarkCheck
} from 'lucide-react';

export default function AudioGuidePlayer({ spot, currentLang }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedVoiceLang, setSelectedVoiceLang] = useState(currentLang === 'hi' ? 'hi-IN' : 'en-US');
  const [synthAvailable, setSynthAvailable] = useState(false);

  const tracks = spot?.audioGuide?.tracks || [];
  const currentTrack = tracks[activeTrackIndex] || tracks[0];

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSynthAvailable(true);
    }
  }, []);

  // Handle Speech Synthesis
  useEffect(() => {
    if (!synthAvailable) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentTrack?.script || "");
      utterance.rate = playbackSpeed;
      utterance.lang = selectedVoiceLang;
      
      utterance.onend = () => {
        if (activeTrackIndex < tracks.length - 1) {
          setActiveTrackIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      };

      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }

    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [isPlaying, activeTrackIndex, playbackSpeed, selectedVoiceLang, currentTrack]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSelectTrack = (index) => {
    setActiveTrackIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="glass-card p-6 border-amber-500/30 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
              Smart Audio Tour • {spot.audioGuide.duration}
            </span>
            <h3 className="font-serif font-bold text-xl text-white">
              Official Audio Guide: {spot.name}
            </h3>
            <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
              <span>Narrator: {spot.audioGuide.narrator}</span>
            </p>
          </div>
        </div>

        {/* Speed & Voice options */}
        <div className="flex items-center gap-2">
          {/* Voice Language */}
          <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl text-xs text-slate-300">
            <Languages className="w-4 h-4 text-amber-400" />
            <select
              value={selectedVoiceLang}
              onChange={(e) => {
                setSelectedVoiceLang(e.target.value);
                if (isPlaying) setIsPlaying(false);
              }}
              className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="en-US" className="bg-slate-800">English (US)</option>
              <option value="en-IN" className="bg-slate-800">English (Indian Accent)</option>
              <option value="hi-IN" className="bg-slate-800">Hindi (हिंदी)</option>
              <option value="fr-FR" className="bg-slate-800">French (Français)</option>
              <option value="es-ES" className="bg-slate-800">Spanish (Español)</option>
            </select>
          </div>

          {/* Speed */}
          <button
            onClick={() => setPlaybackSpeed(s => s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 text-xs font-semibold rounded-xl flex items-center gap-1"
            title="Toggle playback speed"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>{playbackSpeed}x</span>
          </button>
        </div>
      </div>

      {/* Main Player Display */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 mb-6">
        
        {/* Track Title & Waveform */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-amber-400 font-mono font-semibold">
              CHAPTER {activeTrackIndex + 1} OF {tracks.length} • {currentTrack?.time}
            </div>
            <h4 className="font-serif font-bold text-lg text-white mt-1">
              {currentTrack?.title}
            </h4>
          </div>

          {/* Animated Waveform indicator when playing */}
          {isPlaying && (
            <div className="flex items-end gap-1 h-8 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-xl">
              <div className="audio-bar" />
              <div className="audio-bar" />
              <div className="audio-bar" />
              <div className="audio-bar" />
              <div className="audio-bar" />
            </div>
          )}
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-6 py-3">
          <button
            onClick={() => setActiveTrackIndex(prev => Math.max(0, prev - 1))}
            disabled={activeTrackIndex === 0}
            className="p-2 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 hover:scale-105 transition-all flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/30"
          >
            {isPlaying ? <Pause className="w-7 h-7 fill-slate-950" /> : <Play className="w-7 h-7 fill-slate-950 ml-1" />}
          </button>

          <button
            onClick={() => setActiveTrackIndex(prev => Math.min(tracks.length - 1, prev + 1))}
            disabled={activeTrackIndex === tracks.length - 1}
            className="p-2 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
          >
            <RotateCw className="w-5 h-5" />
          </button>
        </div>

        {/* Live Audio Narration Script Box */}
        <div className="mt-4 p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-sm text-slate-200 leading-relaxed font-sans italic border-l-4 border-l-amber-500">
          "{currentTrack?.script}"
        </div>
      </div>

      {/* Synchronized Chapter Playlist */}
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Audio Tour Chapters & Transcript:
      </h4>
      <div className="space-y-2">
        {tracks.map((t, idx) => (
          <div
            key={idx}
            onClick={() => handleSelectTrack(idx)}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              activeTrackIndex === idx
                ? 'bg-amber-500/15 border-amber-500/50 text-white'
                : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/60 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${
                activeTrackIndex === idx ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}>
                {idx + 1}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.title}</div>
                <div className="text-xs text-slate-400 line-clamp-1">{t.script}</div>
              </div>
            </div>
            <span className="text-xs font-mono text-amber-400/90 bg-slate-950 px-2 py-1 rounded">
              {t.time}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
