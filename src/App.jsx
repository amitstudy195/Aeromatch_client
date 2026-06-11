import React, { useState } from 'react';
import Quiz from './components/Quiz';
import Loader from './components/Loader';
import ResultMatrix from './components/ResultMatrix';
import { AlertCircle, ShieldAlert, Sparkles, RefreshCw, Car } from 'lucide-react';

const App = () => {
  const [view, setView] = useState('quiz'); // 'quiz' | 'loading' | 'results' | 'error'
  const [recommendations, setRecommendations] = useState([]);
  const [radicalCuller, setRadicalCuller] = useState(null);
  const [medians, setMedians] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleQuizSubmit = async (inputs) => {
    setView('loading');
    setErrorMessage('');

    // Setup minimum wait of 2.2 seconds for calculating text transitions
    const minWait = new Promise((resolve) => setTimeout(resolve, 2200));

    // API Endpoint resolution (Loaded from .env in development, fallback to relative path in production)
    const API_URL = import.meta.env.VITE_API_URL || '/api/recommendations';

    try {
      const apiCall = fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      }).then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `Server responded with status ${res.status}`);
        }
        return res.json();
      });

      // Execute both the API call and loading wait concurrently
      const [apiResponse] = await Promise.all([apiCall, minWait]);

      setRecommendations(apiResponse.recommendations);
      setRadicalCuller(apiResponse.radicalCuller);
      setMedians(apiResponse.medians);
      setView('results');
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      setErrorMessage(error.message || 'Network error: Could not reach the recommendation server.');
      setView('error');
    }
  };

  const handleReset = () => {
    setRecommendations([]);
    setRadicalCuller(null);
    setMedians(null);
    setErrorMessage('');
    setView('quiz');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Background Graphic Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Global Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={handleReset}>
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white flex items-center">
                AeroMatch <Sparkles className="w-3.5 h-3.5 ml-1 text-indigo-400" />
              </span>
              <span className="text-[10px] text-slate-500 font-bold block -mt-1 font-mono uppercase tracking-widest">
                Contextual Advisor
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs text-slate-400 hidden sm:inline-block font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
              MERN Scoring Engine v1.0
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-12 flex flex-col justify-start">
        
        {/* View States */}
        {view === 'quiz' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Intro text */}
            <div className="text-center max-w-xl mx-auto space-y-3 mb-4">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
                Confused about what car to buy?
              </h1>
              <p className="text-base text-slate-400">
                Forget displacements, wheelbases, and technical jargon. Tell us how you live, and we'll translate it into your top 3 perfect matches.
              </p>
            </div>
            
            <Quiz onSubmit={handleQuizSubmit} />
          </div>
        )}

        {view === 'loading' && <Loader />}

        {view === 'results' && (
          <ResultMatrix
            recommendations={recommendations}
            radicalCuller={radicalCuller}
            medians={medians}
            onReset={handleReset}
          />
        )}

        {view === 'error' && (
          <div className="max-w-md mx-auto bg-slate-900 border border-red-500/25 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fadeIn">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/25 rounded-2xl flex items-center justify-center text-red-400 mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-100">Calculation Failed</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {errorMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-slate-100 py-3 rounded-xl font-bold text-sm transition-all duration-200 border border-slate-700"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset & Try Again</span>
            </button>
          </div>
        )}

      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/60 py-8 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} AeroMatch Platforms Inc. All rights reserved.</span>
          <span className="text-indigo-500/70">Powered by Contextual Matching Weighted Algorithms.</span>
        </div>
      </footer>

    </div>
  );
};

export default App;
