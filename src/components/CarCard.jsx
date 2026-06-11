import React, { useState } from 'react';
import { 
  DollarSign, 
  Gauge, 
  Shield, 
  Quote, 
  ChevronDown, 
  ChevronUp, 
  ThumbsUp, 
  ThumbsDown, 
  AlertTriangle 
} from 'lucide-react';

const CarCard = ({ car, medians }) => {
  const [reviewsOpen, setReviewsOpen] = useState(false);

  // Safely fallback medians if they are missing
  const activeMedians = medians || { price: 31500, mileage: 28, safetyRating: 5 };

  // Color coding states
  const priceColor = car.price <= activeMedians.price 
    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
    : 'text-amber-400 bg-amber-500/10 border-amber-500/20';

  const mileageColor = car.mileage >= activeMedians.mileage 
    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
    : 'text-amber-400 bg-amber-500/10 border-amber-500/20';

  const safetyColor = car.safetyRating >= activeMedians.safetyRating 
    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
    : 'text-amber-400 bg-amber-500/10 border-amber-500/20';

  return (
    <div className="flex flex-col bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-indigo-500/35 transition-all duration-300 h-full">
      
      {/* Top Section / Header */}
      <div className="p-6 pb-4 border-b border-slate-800 relative">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-semibold text-indigo-400 tracking-wider uppercase font-mono">
              {car.make}
            </span>
            <h3 className="text-xl font-bold text-slate-100 mt-0.5">
              {car.model}
            </h3>
            <span className="text-xs text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md mt-1 inline-block">
              {car.variant}
            </span>
          </div>
          
          {/* Match Score Badge */}
          <div className="flex flex-col items-end">
            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400 font-mono">
              {car.matchPercentage}%
            </span>
            <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Match</span>
          </div>
        </div>
      </div>

      {/* Why It Fits Section */}
      <div className="p-6 py-4 flex-grow space-y-4">
        <div className="relative bg-slate-800/20 border border-slate-800/50 rounded-2xl p-4">
          <Quote className="absolute top-3 left-3 w-8 h-8 text-indigo-500/10 pointer-events-none" />
          <p className="text-sm text-slate-300 leading-relaxed pl-4 relative z-10 italic">
            "{car.explanation}"
          </p>
        </div>

        {/* Specs Table */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          {/* Price */}
          <div className={`flex flex-col justify-between p-3 rounded-xl border ${priceColor} transition-colors duration-300`}>
            <div className="flex items-center space-x-1 opacity-70">
              <DollarSign className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Price</span>
            </div>
            <span className="text-base font-extrabold font-mono mt-2 text-slate-100">
              ${car.price.toLocaleString()}
            </span>
            <span className="text-[9px] opacity-65 mt-0.5">
              {car.price <= activeMedians.price ? 'Below Median' : 'Above Median'}
            </span>
          </div>

          {/* Mileage */}
          <div className={`flex flex-col justify-between p-3 rounded-xl border ${mileageColor} transition-colors duration-300`}>
            <div className="flex items-center space-x-1 opacity-70">
              <Gauge className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">MPG</span>
            </div>
            <span className="text-base font-extrabold font-mono mt-2 text-slate-100">
              {car.mileage}
            </span>
            <span className="text-[9px] opacity-65 mt-0.5">
              {car.mileage >= activeMedians.mileage ? 'Efficient' : 'Thirsty'}
            </span>
          </div>

          {/* Safety */}
          <div className={`flex flex-col justify-between p-3 rounded-xl border ${safetyColor} transition-colors duration-300`}>
            <div className="flex items-center space-x-1 opacity-70">
              <Shield className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Safety</span>
            </div>
            <span className="text-base font-extrabold font-mono mt-2 text-slate-100">
              {car.safetyRating} ★
            </span>
            <span className="text-[9px] opacity-65 mt-0.5">
              {car.safetyRating >= activeMedians.safetyRating ? 'Top Rated' : 'Standard'}
            </span>
          </div>
        </div>

        {/* Quick Specs info */}
        <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-800/40 rounded-xl px-4 py-2.5 font-mono">
          <span>{car.specs.seating} Seats</span>
          <span>•</span>
          <span>{car.specs.trunkSpace} cu ft Trunk</span>
          <span>•</span>
          <span className="bg-slate-850 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-300">
            {car.specs.drivetrain}
          </span>
        </div>

        {/* Social Proof Accordion */}
        <div className="border border-slate-800 rounded-xl overflow-hidden mt-4">
          <button
            type="button"
            onClick={() => setReviewsOpen(!reviewsOpen)}
            className="w-full flex justify-between items-center py-2.5 px-4 bg-slate-800/30 hover:bg-slate-800/60 text-xs font-semibold text-slate-300 transition-colors duration-200"
          >
            <span>Real Owner Sentiments</span>
            {reviewsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {reviewsOpen && (
            <div className="p-4 bg-slate-900/40 border-t border-slate-800 space-y-3.5 animate-slideDown">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  <ThumbsUp className="w-3 h-3" />
                  <span>The Love</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-4">
                  {car.reviewsSummary.positive}
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-[10px] text-rose-400 font-bold uppercase tracking-wider">
                  <ThumbsDown className="w-3 h-3" />
                  <span>The Catch</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-4">
                  {car.reviewsSummary.negative}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trade-off Footer */}
      <div className="p-4 bg-slate-800/30 border-t border-slate-800 mt-auto flex items-start space-x-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500/80 font-mono">
            Consider the Compromise:
          </span>
          <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
            {car.tradeOff}
          </p>
        </div>
      </div>

    </div>
  );
};

export default CarCard;
