import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  HelpCircle, 
  Award, 
  ArrowRight, 
  MessageSquare,
  Sparkles,
  ClipboardList
} from 'lucide-react';

const ConfidenceCompanion = ({ recommendations }) => {
  const [checklist, setChecklist] = useState([
    { id: 'test_drive', text: 'Book test drives for all 3 recommended models', checked: false },
    { id: 'cargo_test', text: 'Bring your largest luggage/strollers to test trunk capacity in-person', checked: false },
    { id: 'insurance', text: 'Request insurance premium quotes for each model', checked: false },
    { id: 'financing', text: 'Compare dealership financing rates against your local bank/credit union', checked: false },
    { id: 'maintenance', text: 'Ask the service department for the estimated 3-year maintenance cost schedule', checked: false }
  ]);

  const toggleCheck = (id) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const checkedCount = checklist.filter(c => c.checked).length;
  const progressPercent = Math.round((checkedCount / checklist.length) * 100);

  // Generate specific dealership conversation starters based on the recommended cars
  const getDealershipQuestions = (car) => {
    const questions = [];
    const modelLower = car.model.toLowerCase();

    if (modelLower.includes('prius')) {
      questions.push("Ask to test drive on both highway and local streets to evaluate hybrid transition smoothness.");
      questions.push("Ask the dealer about their battery warranty duration and replacement coverage details.");
    } else if (modelLower.includes('rav4')) {
      questions.push("Ask the dealer if the highway cabin noise insulation package is installed on this trim.");
      questions.push("Inquire about Toyota's current promotional financing rate for AWD models.");
    } else if (modelLower.includes('explorer') || modelLower.includes('telluride') || modelLower.includes('durango') || modelLower.includes('q7') || modelLower.includes('xc90')) {
      questions.push("Have the salesperson demonstrate folding the third-row seats down. Try loading cargo to check the load floor flatndess.");
      questions.push("Ask for the real-world fuel economy owners report when fully loaded with passengers.");
    } else if (modelLower.includes('macan') || car.make.toLowerCase().includes('bmw') || car.make.toLowerCase().includes('audi') || car.make.toLowerCase().includes('porsche')) {
      questions.push("Request an itemized printout of the recommended 10k/20k mile service schedules and prices.");
      questions.push("Inquire about certified pre-owned (CPO) options or extended bumper-to-bumper warranties.");
    } else if (modelLower.includes('outback') || modelLower.includes('bronco')) {
      questions.push("Ask the dealer to demonstrate the active driver-assist (EyeSight/Co-Pilot360) package during the test drive.");
      questions.push("Check if rugged accessories like rubber cargo mats and side protectors are included in the price.");
    } else {
      questions.push("Ask to pair your smartphone during the test drive to verify Apple CarPlay or Android Auto connectivity.");
      questions.push("Check standard warranty coverage compared to optional service contracts.");
    }
    
    // Universal query
    questions.push("Ask if they have any incoming inventory matching this specification without dealer-added markup packages.");
    
    return questions;
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden space-y-8 shadow-2xl">
      {/* Background glow decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800 relative z-10">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
              Dealership Companion
            </span>
            <span className="flex items-center text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              <Sparkles className="w-3 h-3 mr-1" /> Confidence Builder
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-100">
            From Shortlist to Purchase Confidence
          </h3>
          <p className="text-sm text-slate-400 max-w-2xl">
            A personalized guide designed to take you to the dealership fully armed with the right questions and next steps.
          </p>
        </div>

        {/* Confidence Gauge */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 w-full md:w-64 space-y-2 flex-shrink-0">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400">Confidence Gauge</span>
            <span className="text-violet-400 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 text-center font-mono">
            {progressPercent === 100 
              ? "🎉 You are fully prepared to buy!" 
              : "Check off items below to boost confidence."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Left: Interactive Checklist */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2">
            <ClipboardList className="w-5 h-5 text-indigo-400" />
            <h4 className="font-bold text-slate-200 text-sm uppercase tracking-wide">
              Your Next Step Action Items
            </h4>
          </div>
          
          <div className="space-y-3">
            {checklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`w-full text-left flex items-start space-x-3.5 p-4 rounded-2xl border transition-all duration-200 ${
                  item.checked 
                    ? 'bg-indigo-600/10 border-indigo-500/30 text-slate-300' 
                    : 'bg-slate-950/40 border-slate-850 hover:border-slate-800 text-slate-400 hover:text-slate-300'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {item.checked ? (
                    <CheckSquare className="w-4 h-4 text-indigo-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-600" />
                  )}
                </div>
                <span className="text-xs sm:text-sm leading-relaxed">{item.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Dealership Conversation Starters */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 pb-2">
            <MessageSquare className="w-5 h-5 text-violet-400" />
            <h4 className="font-bold text-slate-200 text-sm uppercase tracking-wide">
              Smart Questions to Ask the Dealer
            </h4>
          </div>

          <div className="space-y-4">
            {recommendations.map((car, idx) => (
              <div 
                key={car._id} 
                className="bg-slate-950/40 border border-slate-850 rounded-2xl p-4.5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-300">
                      {idx + 1}
                    </span>
                    <h5 className="font-bold text-slate-200 text-xs sm:text-sm">
                      {car.make} {car.model} <span className="text-slate-500 font-mono text-xs">({car.variant})</span>
                    </h5>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {car.matchPercentage}% Match
                  </span>
                </div>

                <ul className="space-y-2.5 pl-2">
                  {getDealershipQuestions(car).map((q, qidx) => (
                    <li key={qidx} className="flex items-start space-x-2 text-xs text-slate-400">
                      <ArrowRight className="w-3.5 h-3.5 text-violet-500 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Footer Motivation Banner */}
      <div className="bg-gradient-to-r from-indigo-950/40 to-violet-950/40 border border-indigo-500/10 rounded-2xl p-4 flex items-center space-x-3 text-xs text-slate-300">
        <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
        <p>
          <strong>Confidence Hack:</strong> Dealerships count on buyers making emotional, quick decisions. Walking in with your <strong>AeroMatch shortlist</strong> and this checklist shows them you are a data-driven buyer who knows exactly what they need.
        </p>
      </div>

    </div>
  );
};

export default ConfidenceCompanion;
