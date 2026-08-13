import React, { useState } from 'react';
import { Calendar, Clock, CheckSquare, Square, MapPin, Sparkles, Plus, Wallet, ChevronRight } from 'lucide-react';

export default function TourItinerary({ spot }) {
  const [completedSteps, setCompletedSteps] = useState([]);
  const itinerary = spot?.itinerary || [];

  const toggleStep = (idx) => {
    if (completedSteps.includes(idx)) {
      setCompletedSteps(completedSteps.filter(i => i !== idx));
    } else {
      setCompletedSteps([...completedSteps, idx]);
    }
  };

  const progressPercent = Math.round((completedSteps.length / itinerary.length) * 100) || 0;

  return (
    <div className="glass-card p-6 border-slate-700/80 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">Smart Tour Planner</span>
            <span className="text-xs text-slate-400">• Interactive Schedule</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            Interactive Tour Itinerary for {spot.name}
          </h3>
          <p className="text-xs text-slate-400">
            Hour-by-hour recommended schedule for maximum enjoyment, photo lightings, and local culinary stops
          </p>
        </div>

        {/* Progress indicator */}
        <div className="bg-slate-900 border border-slate-700/80 p-3 rounded-2xl flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Schedule Progress</div>
            <div className="font-serif font-extrabold text-amber-400 text-sm">
              {completedSteps.length} / {itinerary.length} Steps
            </div>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-amber-500 flex items-center justify-center font-bold text-xs text-white bg-amber-500/10">
            {progressPercent}%
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
        <div
          className="bg-gradient-to-r from-amber-500 to-yellow-300 h-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Timeline Steps */}
      <div className="space-y-4 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-800">
        {itinerary.map((step, idx) => {
          const isDone = completedSteps.includes(idx);
          return (
            <div
              key={idx}
              onClick={() => toggleStep(idx)}
              className={`relative pl-14 p-4 rounded-2xl border transition-all cursor-pointer ${
                isDone
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-300'
                  : 'bg-slate-900/80 border-slate-800 hover:border-amber-500/40 text-white'
              }`}
            >
              {/* Checkbox Icon Marker */}
              <div className={`absolute left-3 top-4 w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                isDone ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-amber-400 border border-slate-700'
              }`}>
                {isDone ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                    {step.time}
                  </span>
                  {step.timeSpent && (
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" /> {step.timeSpent}
                    </span>
                  )}
                </div>

                <h4 className={`font-serif font-bold text-base ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                  {step.title}
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {step.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
