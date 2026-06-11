import React, { useState } from 'react';
import { 
  DollarSign, 
  ChevronRight, 
  ChevronLeft, 
  Car, 
  Users, 
  Compass, 
  Mountain, 
  Shield, 
  Fuel, 
  Package, 
  Sparkles,
  Percent
} from 'lucide-react';

const Quiz = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [budget, setBudget] = useState(35000);
  const [primaryUse, setPrimaryUse] = useState('city_commute');
  const [mustHave, setMustHave] = useState('safety');

  const useCases = [
    {
      id: 'city_commute',
      title: 'City Commute',
      description: 'Bumper-to-bumper city commute, tight parking, stop-and-go traffic.',
      icon: Car,
      color: 'from-blue-500/20 to-indigo-500/20 border-indigo-500/30'
    },
    {
      id: 'family_hauler',
      title: 'Family Hauler',
      description: 'Hauling kids, groceries, and family gear. Priority on space and safety.',
      icon: Users,
      color: 'from-emerald-500/20 to-teal-500/20 border-teal-500/30'
    },
    {
      id: 'road_trips',
      title: 'Long Road Trips',
      description: 'Highway driving, comfort for long stretches, and highway efficiency.',
      icon: Compass,
      color: 'from-amber-500/20 to-orange-500/20 border-orange-500/30'
    },
    {
      id: 'weekend_adventure',
      title: 'Weekend Adventure',
      description: 'Heading outdoors, tackling rough terrain, sports gear, and dirt tracks.',
      icon: Mountain,
      color: 'from-rose-500/20 to-pink-500/20 border-rose-500/30'
    }
  ];

  const dealBreakers = [
    {
      id: 'safety',
      title: 'Safety First',
      description: 'High crash-test ratings and passenger protection.',
      icon: Shield,
      color: 'hover:border-indigo-500/50'
    },
    {
      id: 'fuel_efficiency',
      title: 'Fuel Efficiency',
      description: 'Fewer trips to the gas station and better MPG.',
      icon: Fuel,
      color: 'hover:border-emerald-500/50'
    },
    {
      id: 'cargo_space',
      title: 'Trunk & Cargo Space',
      description: 'Max volume for luggage, strollers, or camping gear.',
      icon: Package,
      color: 'hover:border-amber-500/50'
    },
    {
      id: 'low_cost',
      title: 'Lowest Overall Cost',
      description: 'Saving on initial price and long-term maintenance.',
      icon: DollarSign,
      color: 'hover:border-rose-500/50'
    }
  ];

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleQuickBudget = (val) => {
    setBudget(val);
  };

  const handleGenerate = () => {
    onSubmit({ budget, primaryUse, mustHave });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden transition-all duration-300">
      
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header & Steps Counter */}
      <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Preference Profiler
          </span>
          <h2 className="text-2xl font-bold text-slate-100 mt-1">Find Your Ideal Match</h2>
        </div>
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-2.5 rounded-full transition-all duration-300 ${
                s === step ? 'w-8 bg-indigo-500' : s < step ? 'w-3 bg-indigo-500/40' : 'w-3 bg-slate-800'
              }`}
            />
          ))}
          <span className="text-xs font-mono text-slate-400 pl-2">Step {step} of 3</span>
        </div>
      </div>

      {/* Step 1: Budget */}
      {step === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-slate-200">What is your maximum target budget?</h3>
            <p className="text-sm text-slate-400">
              We will only show cars that fit this limit (allowing up to a 10% stretch for near-perfect matches).
            </p>
          </div>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[20000, 30000, 45000, 60000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => handleQuickBudget(val)}
                className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  budget === val 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20' 
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                ${val / 1000}k
              </button>
            ))}
          </div>

          {/* Budget Slider */}
          <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Target Limit</span>
              <span className="text-2xl font-extrabold text-indigo-400 font-mono">
                ${budget.toLocaleString()}
              </span>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="15000"
                max="70000"
                step="1000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                <span>$15,000</span>
                <span>$45,000</span>
                <span>$70,000</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Primary Use */}
      {step === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-slate-200">What does a typical day look like for this car?</h3>
            <p className="text-sm text-slate-400">
              This helps our engine weigh criteria like mileage, seating configurations, or drivetrain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {useCases.map((uc) => {
              const Icon = uc.icon;
              const isSelected = primaryUse === uc.id;
              return (
                <button
                  key={uc.id}
                  type="button"
                  onClick={() => setPrimaryUse(uc.id)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-40 ${
                    isSelected 
                      ? `bg-gradient-to-br ${uc.color} border-indigo-500 shadow-xl ring-1 ring-indigo-500` 
                      : 'bg-slate-800/40 border-slate-800 hover:border-slate-700/80 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`p-2.5 rounded-xl ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-base">{uc.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{uc.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Deal Breakers */}
      {step === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-slate-200">Select your absolute number one priority</h3>
            <p className="text-sm text-slate-400">
              Our sentiment parser will penalize cars with poor owner reviews in this category.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dealBreakers.map((db) => {
              const Icon = db.icon;
              const isSelected = mustHave === db.id;
              return (
                <button
                  key={db.id}
                  type="button"
                  onClick={() => setMustHave(db.id)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-300 flex items-center space-x-4 ${
                    isSelected 
                      ? 'bg-indigo-600/20 border-indigo-500 shadow-xl ring-1 ring-indigo-500' 
                      : 'bg-slate-800/40 border-slate-800 hover:bg-slate-800/60'
                  } ${db.color}`}
                >
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">{db.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{db.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8 border-t border-slate-800 pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="flex items-center space-x-2 text-slate-400 hover:text-slate-200 text-sm font-semibold transition-colors duration-200 py-2.5 px-4 rounded-xl hover:bg-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        ) : (
          <div></div> // Spacer
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 transition-all duration-200"
          >
            <span>Continue</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleGenerate}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white py-3 px-6 rounded-xl text-sm font-bold shadow-xl shadow-indigo-600/20 hover:shadow-indigo-500/35 transition-all duration-200 animate-pulse-slow"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate My Shortlist</span>
          </button>
        )}
      </div>

    </div>
  );
};

export default Quiz;
