import React, { useState, useEffect } from 'react';
import { Truck, Phone, X, ShieldAlert, CheckCircle2, Navigation, Radio, MapPin, Gauge } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface AmbulanceTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientName: string;
  patientLocation: string;
  isDark: boolean;
}

export const AmbulanceTrackerModal: React.FC<AmbulanceTrackerModalProps> = ({
  isOpen,
  onClose,
  patientName,
  patientLocation,
  isDark,
}) => {
  const [etaSeconds, setEtaSeconds] = useState<number>(254); // ~4m 14s
  const [telemetrySent, setTelemetrySent] = useState<boolean>(false);
  const [progressPercent, setProgressPercent] = useState<number>(18);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setEtaSeconds((prev) => {
        if (prev <= 1) return 1;
        return prev - 1;
      });
      setProgressPercent((prev) => {
        if (prev >= 92) return 92;
        return prev + 0.3;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const minutes = Math.floor(etaSeconds / 60);
  const seconds = etaSeconds % 60;
  const etaString = `${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;

  const handleTransmitTelemetry = () => {
    soundEngine.playSuccess();
    setTelemetrySent(true);
    setTimeout(() => setTelemetrySent(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className={`w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[92vh] ${
        isDark ? 'bg-slate-900 border-rose-500/50 shadow-rose-950/50 text-slate-100' : 'bg-white border-rose-300 shadow-xl text-slate-900'
      }`}>
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-700 via-red-600 to-rose-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 border border-white/30 animate-pulse">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-black uppercase px-2 py-0.5 rounded bg-yellow-400 text-slate-950">
                  CODE 3 • RED ALERT
                </span>
                <span className="text-xs font-semibold text-rose-100">Live ALS Dispatch Active</span>
              </div>
              <h2 className="text-base sm:text-lg font-black tracking-tight mt-0.5">
                108 Advanced Cardiac Crash Cart Ambulance (BR-01-ALS-108)
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Status & ETA Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-4 rounded-2xl border ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Est. Time of Arrival (ETA)</span>
              <span className="text-2xl font-black text-rose-500 font-mono tracking-tight">{etaString}</span>
              <span className="text-[11px] text-slate-400 block mt-0.5">Distance: ~2.1 km remaining</span>
            </div>

            <div className={`p-4 rounded-2xl border ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Assigned Paramedic Crew</span>
              <strong className="text-sm font-bold text-slate-100 block mt-1">Ravi Shankar (ALS EMT-P #901)</strong>
              <span className="text-[11px] text-emerald-400 font-mono">Driver: Manoj Sah • Rig 04</span>
            </div>

            <div className={`p-4 rounded-2xl border ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Onboard Equipment Ready</span>
              <div className="flex items-center gap-1.5 flex-wrap mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">12-Lead ECG</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">Defibrillator</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">Oxygen Ventilator</span>
              </div>
            </div>
          </div>

          {/* Interactive GPS Route Canvas Simulation */}
          <div className="relative rounded-2xl border border-slate-800 bg-slate-950 p-4 overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Navigation className="w-3.5 h-3.5 animate-spin" />
                <span>GPS Live Telemetry Satellite Feed • Patna North Grid</span>
              </span>
              <span className="text-yellow-400 font-bold">Vehicle Speed: 62 km/h • Siren ON</span>
            </div>

            {/* Visual SVG Map Simulation */}
            <div className="relative w-full h-56 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px]" />

              {/* SVG Track */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 800 240">
                <defs>
                  <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>

                {/* Base Route Path */}
                <path
                  d="M 60 180 Q 220 50, 420 130 T 740 60"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Active Glowing Path */}
                <path
                  d="M 60 180 Q 220 50, 420 130 T 740 60"
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="5"
                  strokeDasharray="8 4"
                  className="animate-pulse"
                />

                {/* Depot Point */}
                <circle cx="60" cy="180" r="10" fill="#ef4444" />
                <text x="60" y="210" fill="#94a3b8" fontSize="11" textAnchor="middle" fontWeight="bold">
                  PMCH Emergency Depot
                </text>

                {/* Moving Ambulance Indicator along path */}
                <g transform={`translate(${60 + (progressPercent / 100) * 680}, ${180 - Math.sin((progressPercent / 100) * Math.PI) * 110})`}>
                  <circle cx="0" cy="0" r="18" fill="#ef4444" fillOpacity="0.3" className="animate-ping" />
                  <circle cx="0" cy="0" r="12" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="10" textAnchor="middle" fontWeight="black">
                    🚑
                  </text>
                  <text x="0" y="-18" fill="#facc15" fontSize="10" textAnchor="middle" fontWeight="bold">
                    BR-01 (ALS)
                  </text>
                </g>

                {/* Destination Point (Patient Kiosk) */}
                <circle cx="740" cy="60" r="12" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                <text x="740" y="90" fill="#10b981" fontSize="11" textAnchor="middle" fontWeight="bold">
                  Patient Kiosk Locus
                </text>
              </svg>
            </div>

            {/* Destination Bar */}
            <div className="flex items-center justify-between mt-3 text-xs flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">
                  Target Destination: <strong>{patientLocation || 'District Hospital Kiosk Node 01, Patna'}</strong>
                </span>
              </div>
              <span className="text-slate-400">Patient: {patientName} (52Y / Male)</span>
            </div>
          </div>

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleTransmitTelemetry}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md ${
                telemetrySent
                  ? 'bg-emerald-600 text-white'
                  : isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40'
                  : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-300'
              }`}
            >
              {telemetrySent ? <CheckCircle2 className="w-4 h-4" /> : <Radio className="w-4 h-4 text-cyan-400" />}
              <span>{telemetrySent ? 'Telemetry Streamed to Ambulance!' : 'Transmit Live Telemetry to Inbound Rig'}</span>
            </button>

            <div className="flex items-center gap-2">
              <a
                href="tel:108"
                className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call Paramedic Directly (108)</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
              >
                Minimize Map
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
