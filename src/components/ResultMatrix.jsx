import React from 'react';
import CarCard from './CarCard';
import { RefreshCw, Ban, AlertOctagon, HelpCircle } from 'lucide-react';
import ConfidenceCompanion from './ConfidenceCompanion';

const ResultMatrix = ({ recommendations, radicalCuller, medians, onReset }) => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Top Header & Reset Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-bold">
            The Decision Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
            Your Personalized Shortlist
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Instead of technical jargon, we've filtered the inventory based on your actual lifestyle profile.
          </p>
        </div>
        
        <button
          type="button"
          onClick={onReset}
          className="flex items-center space-x-2 bg-slate-850 hover:bg-slate-800 text-slate-200 hover:text-slate-100 border border-slate-750 hover:border-slate-700 py-3 px-5 rounded-2xl text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retake Quiz</span>
        </button>
      </div>

      {/* Top 3 Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {recommendations.map((car) => (
          <CarCard key={car._id} car={car} medians={medians} />
        ))}
      </div>

      {/* Radical Culler Box */}
      {radicalCuller && (
        <div className="bg-slate-950/80 border border-rose-500/20 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
            {/* Warning Icon Badge */}
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 flex-shrink-0">
              <Ban className="w-6 h-6" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                  Strict Filtration Warning
                </span>
                <span className="text-xs font-mono text-slate-500">
                  Radical Culler Engine
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-200">
                The "Almost Made It" Excluded Candidate
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
                {radicalCuller.cullReason}
              </p>
              
              {/* Mini details of culled car */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-mono text-slate-400">
                <span>Model: <strong className="text-slate-300">{radicalCuller.make} {radicalCuller.model} ({radicalCuller.variant})</strong></span>
                <span className="hidden sm:inline">•</span>
                <span>Price: <strong className="text-slate-300">${radicalCuller.price.toLocaleString()}</strong></span>
                <span className="hidden sm:inline">•</span>
                <span>MPG: <strong className="text-slate-300">{radicalCuller.mileage}</strong></span>
                <span className="hidden sm:inline">•</span>
                <span>Safety: <strong className="text-slate-300">{radicalCuller.safetyRating} ★</strong></span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confidence Checklist & Dealership Companion */}
      <ConfidenceCompanion recommendations={recommendations} />

      {/* Info Card Explaining Scoring */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 flex items-start space-x-4">
        <HelpCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-slate-200">How did we score these?</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Our platform runs your inputs against a backend matching model. We filter out cars that exceed your budget by more than 10%, evaluate seating and space specifications against your primary use, and apply keyword-matching sentiment penalties across owner reviews to weed out known reliability or space issues.
          </p>
        </div>
      </div>

    </div>
  );
};

export default ResultMatrix;
