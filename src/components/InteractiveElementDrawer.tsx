import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Square, Volume2, Activity, Cpu, Sparkles, CheckCircle2, ShieldAlert, FileText, ArrowRight } from 'lucide-react';
import { InteractiveElementInfo, LandingTheme } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface InteractiveElementDrawerProps {
  element: InteractiveElementInfo | null;
  onClose: () => void;
  theme: LandingTheme;
  onOpenKioskDemo: () => void;
}

export const InteractiveElementDrawer: React.FC<InteractiveElementDrawerProps> = ({
  element,
  onClose,
  theme,
  onOpenKioskDemo,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeSimulationMode, setActiveSimulationMode] = useState<'normal' | 'stress' | 'deep_breath'>('normal');
  const [liveValueOffset, setLiveValueOffset] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveValueOffset((prev) => (prev + 1) % 100);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  if (!element) return null;

  const isPearlTheme = theme === 'pearl_teal';

  const handleAudioDemo = () => {
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      if (element.id === 'stethoscope') {
        soundEngine.playHeartbeat();
      } else if (element.id === 'brain_node') {
        soundEngine.playWhoosh();
      } else {
        soundEngine.playBeep();
      }
      setTimeout(() => setIsPlayingAudio(false), 3000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 ${
            isPearlTheme
              ? 'bg-white/95 text-slate-900 border border-slate-200 shadow-2xl shadow-cyan-900/15'
              : 'bg-slate-900/95 text-slate-100 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20'
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-cyan-500/20">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider text-teal-600 dark:text-teal-400 bg-teal-500/10 border border-teal-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                {element.tag}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                {element.title}
              </h2>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {element.subtitle}
              </p>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description & Overview */}
          <div className="mt-6 space-y-6">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {element.description}
            </p>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {element.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all ${
                    isPearlTheme
                      ? 'bg-slate-50/80 border-slate-200/80 shadow-sm'
                      : 'bg-slate-800/60 border-cyan-500/20'
                  }`}
                >
                  <span className="text-xs font-medium text-slate-400 block mb-1">
                    {m.label}
                  </span>
                  <div className="text-lg font-bold font-mono text-cyan-600 dark:text-cyan-400 flex items-baseline gap-1">
                    {m.value}
                  </div>
                  {m.unit && (
                    <span className="text-[11px] text-slate-400 font-mono">
                      {m.unit}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Live Interactive Telemetry Canvas / Waveform */}
            <div
              className={`p-5 rounded-2xl border relative overflow-hidden ${
                isPearlTheme
                  ? 'bg-slate-900 text-cyan-400 border-slate-800'
                  : 'bg-slate-950 text-cyan-400 border-cyan-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-cyan-300">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 animate-pulse text-teal-400" />
                  <span>REAL-TIME SPECTROGRAM & TELEMETRY STREAM</span>
                </div>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  FEED ACTIVE
                </span>
              </div>

              {/* Dynamic SVG Waveform */}
              <div className="h-24 w-full relative flex items-center">
                <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00d2b4" />
                      <stop offset="50%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  <line x1="0" y1="50" x2="500" y2="50" stroke="#1e293b" strokeDasharray="4 4" />
                  <line x1="0" y1="25" x2="500" y2="25" stroke="#0f172a" strokeDasharray="2 2" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="#0f172a" strokeDasharray="2 2" />
                  
                  {/* Dynamic Sine / ECG curve */}
                  <path
                    d={`M 0 50 
                      Q 50 ${50 + Math.sin((liveValueOffset * 0.1)) * 18} 100 50 
                      T 180 50 
                      L 200 45 L 210 80 L 225 15 L 240 60 L 255 50 
                      Q 320 ${50 + Math.cos((liveValueOffset * 0.15)) * 25} 380 50 
                      T 500 50`}
                    fill="none"
                    stroke="url(#waveGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Audio & Simulation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAudioDemo}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition-colors font-mono"
                  >
                    {isPlayingAudio ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlayingAudio ? 'MUTE ACOUSTIC STREAM' : 'PLAY ACOUSTIC FEEDBACK'}
                  </button>
                </div>
                <div className="flex items-center gap-2 font-mono text-slate-400">
                  <span>LATENCY: 12ms</span>
                  <span>|</span>
                  <span>BANDWIDTH: 4.8 MB/s</span>
                </div>
              </div>
            </div>

            {/* Clinical Significance Box */}
            <div
              className={`p-4 sm:p-5 rounded-2xl border ${
                isPearlTheme
                  ? 'bg-teal-50/70 border-teal-200/80 text-teal-950'
                  : 'bg-teal-950/40 border-teal-500/30 text-teal-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-500" />
                Clinical Diagnostic Significance
              </div>
              <p className="text-sm leading-relaxed">
                {element.clinicalSignificance}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-cyan-500/20">
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-2xl text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              Close Inspector
            </button>
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
                onOpenKioskDemo();
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl text-sm font-bold text-slate-900 bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 shadow-lg shadow-cyan-500/25 transition-all transform hover:scale-102"
            >
              <span>Test Live in Kiosk Simulator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
