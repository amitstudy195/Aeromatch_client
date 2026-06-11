import React, { useState, useEffect } from 'react';

const Loader = () => {
  const [textIndex, setTextIndex] = useState(0);

  const loadingTexts = [
    "Connecting to platform database...",
    "Filtering vehicles within target budget...",
    "Running lifestyle suitability weights...",
    "Evaluating crash test ratings...",
    "Scanning user reviews for negative safety sentiment...",
    "Assessing real-world fuel economy reports...",
    "Verifying cargo capacity constraints...",
    "Analyzing pricing and ownership tradeoffs...",
    "Selecting the Radical Culler candidate...",
    "Constructing your personalized recommendations..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 850);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 min-h-[60vh]">
      {/* Premium Pulsing Spinner */}
      <div className="relative flex items-center justify-center w-24 h-24 mb-8">
        <div className="absolute w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
        <div className="absolute w-full h-full border-4 border-t-indigo-500 border-r-violet-500 rounded-full animate-spin"></div>
        <div className="absolute w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center shadow-inner">
          <svg className="w-8 h-8 text-indigo-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
      </div>

      {/* Dynamic Text Messages */}
      <h3 className="text-xl font-semibold text-slate-100 mb-2 transition-all duration-300 text-center">
        Contextual Scoring Engine
      </h3>
      <p className="text-sm text-indigo-400/80 animate-pulse font-mono tracking-wide text-center max-w-md h-6">
        {loadingTexts[textIndex]}
      </p>

      {/* Skeleton Cards Backdrop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12 opacity-30 pointer-events-none">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4">
            <div className="h-6 bg-slate-700 rounded w-2/3 animate-pulse"></div>
            <div className="h-4 bg-slate-700 rounded w-1/3 animate-pulse"></div>
            <div className="space-y-2 pt-4">
              <div className="h-3 bg-slate-700 rounded animate-pulse"></div>
              <div className="h-3 bg-slate-700 rounded animate-pulse"></div>
              <div className="h-3 bg-slate-700 rounded w-5/6 animate-pulse"></div>
            </div>
            <div className="h-10 bg-slate-700 rounded animate-pulse pt-6"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loader;
