import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  Sparkles,
  ArrowRight,
  Activity,
  Cpu,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { ThemeToggle } from './ThemeToggle';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const TOTAL_DURATION_MS = 6000;
  const [timeLeftMs, setTimeLeftMs] = useState<number>(TOTAL_DURATION_MS);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    // Sound impact / welcome chime on mount
    try {
      soundEngine.init();
      soundEngine.playImpact();
    } catch {
      // safe fallback
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, TOTAL_DURATION_MS - elapsed);
      const currentProgress = Math.min(100, (elapsed / TOTAL_DURATION_MS) * 100);

      setTimeLeftMs(remaining);
      setProgress(currentProgress);

      if (remaining <= 0) {
        clearInterval(interval);
        soundEngine.playWhoosh(1.2);
        onFinish();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onFinish]);

  const handleSkip = () => {
    soundEngine.init();
    soundEngine.playClick();
    onFinish();
  };

  const secondsDisplay = Math.ceil(timeLeftMs / 1000);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between items-center relative overflow-hidden select-none p-6">
      {/* Dynamic Background Glow & Ambient Waves */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(6,182,212,0.22),rgba(15,23,42,0)_60%)] pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />

      {/* Top ABDM Badge */}
      <header className="w-full max-w-5xl flex items-center justify-between z-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest font-mono">
            Govt of India • ABDM Digital Health Network
          </span>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            onClick={handleSkip}
            className="px-4 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            <span>Skip to Login (छोड़ें)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Central Hero Branding */}
      <main className="flex-1 flex flex-col items-center justify-center text-center z-10 max-w-2xl my-auto">
        {/* Animated Holographic Medical Emblem */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 rounded-3xl opacity-35 blur-xl group-hover:opacity-60 transition duration-700 animate-pulse" />
          
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-slate-950 border-2 border-cyan-500/50 p-1 flex items-center justify-center shadow-2xl relative">
            <div className="w-full h-full rounded-[22px] bg-gradient-to-br from-cyan-950/80 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-3 overflow-hidden">
              <HeartPulse className="w-12 h-12 text-cyan-400 animate-bounce transition-transform" />
              
              {/* Pulsing ECG line SVG */}
              <svg className="w-20 h-5 mt-1 text-teal-300/80" viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M0 10 H25 L32 2 L40 18 L48 6 L55 14 L62 10 H100" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 shadow-lg">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Main Title: AROGYA AI KIOSK */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold tracking-widest uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Ayushman Bharat AI Clinical Intake</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-teal-300 tracking-tight drop-shadow-md">
            AROGYA AI KIOSK
          </h1>

          {/* Replaced description & 11 languages with prominent AUTOMATED HEALTHCARE ECOSYSTEM */}
          <div className="pt-1">
            <p className="text-lg sm:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 uppercase font-mono">
              AUTOMATED HEALTHCARE ECOSYSTEM
            </p>
          </div>
        </div>
      </main>

      {/* Bottom 6-Second Countdown Progress Bar */}
      <footer className="w-full max-w-md z-10 space-y-3 pb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Starting Patient Check-In System...</span>
          </span>
          <span className="text-cyan-300 font-mono font-bold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
            0{secondsDisplay}s
          </span>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 rounded-full transition-all duration-75 shadow-lg shadow-cyan-500/40"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-[11px] text-slate-500 text-center">
          Loading secure ABDM Gateway & biometric modules. Transitioning to login in {secondsDisplay} second{secondsDisplay === 1 ? '' : 's'}.
        </p>
      </footer>
    </div>
  );
};
