import React, { useState, useEffect } from 'react';
import { AlertTriangle, Siren, Flame, Activity, Heart, Wind, Thermometer, ShieldAlert, CheckCircle2, XCircle, Plus, Eye, Truck } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { AmbulanceTrackerModal } from './AmbulanceTrackerModal';

interface EmergencyRedFlagsEngineProps {
  isDark: boolean;
  patientName: string;
}

export const EmergencyRedFlagsEngine: React.FC<EmergencyRedFlagsEngineProps> = ({
  isDark,
  patientName,
}) => {
  // 5-Second Siren Countdown State
  const [sirenActive, setSirenActive] = useState<boolean>(false);
  const [sirenRemainingSeconds, setSirenRemainingSeconds] = useState<number>(0);

  // Ambulance Tracker Modal State
  const [isAmbulanceModalOpen, setIsAmbulanceModalOpen] = useState<boolean>(false);

  // Interactive Live Vitals State
  const [vitals, setVitals] = useState({
    bpSystolic: 154,
    bpDiastolic: 98,
    heartRate: 112,
    spO2: 91,
    respiratoryRate: 24,
    tempFahrenheit: 99.2,
    bloodGlucose: 168,
  });

  // Verified Red-Flag Diagnostic Indicators
  const [indicators, setIndicators] = useState<Array<{ id: string; name: string; isCritical: boolean; category: string; detail: string }>>([
    {
      id: 'ind-1',
      name: 'Crushing Retrosternal Chest Heaviness (>20 mins)',
      isCritical: true,
      category: 'Cardiovascular',
      detail: 'Acute coronary syndrome presentation with ischemic pattern.',
    },
    {
      id: 'ind-2',
      name: 'Profuse Cold Diaphoresis & Vasomotor Collapse',
      isCritical: true,
      category: 'Autonomic',
      detail: 'Sympathetic hyperactivity with acute hemodynamic stress.',
    },
    {
      id: 'ind-3',
      name: 'Peripheral SpO2 Hypoxia (< 92% on Room Air)',
      isCritical: true,
      category: 'Respiratory',
      detail: 'Impaired ventilation-perfusion matching requiring supplemental oxygen.',
    },
    {
      id: 'ind-4',
      name: 'Neurological Alertness & GCS Score (15/15)',
      isCritical: false,
      category: 'Neurology',
      detail: 'Intact pupillary reflex and oriented in time, space, and person.',
    },
    {
      id: 'ind-5',
      name: 'Peripheral Bilateral Pedal Edema',
      isCritical: false,
      category: 'Circulation',
      detail: 'No pitting edema detected in bilateral lower extremities.',
    },
    {
      id: 'ind-6',
      name: 'Abdominal Peritoneal Rebound Tenderness',
      isCritical: false,
      category: 'Gastrointestinal',
      detail: 'Soft, non-distended, no acute surgical peritonitis signs.',
    },
  ]);

  const [indicatorFilter, setIndicatorFilter] = useState<'all' | 'critical' | 'safe'>('all');

  // Trigger 5-Second Test Siren Alert
  const handleTrigger5SecSiren = () => {
    if (sirenActive) {
      soundEngine.stopSiren();
      setSirenActive(false);
      setSirenRemainingSeconds(0);
      return;
    }

    soundEngine.playSiren(5);
    setSirenActive(true);
    setSirenRemainingSeconds(5);
  };

  useEffect(() => {
    let timer: any;
    if (sirenActive && sirenRemainingSeconds > 0) {
      timer = setInterval(() => {
        setSirenRemainingSeconds((prev) => {
          if (prev <= 1) {
            setSirenActive(false);
            soundEngine.stopSiren();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [sirenActive, sirenRemainingSeconds]);

  // Preset Vital Simulators
  const applyPresetVitals = (type: 'acs' | 'sepsis' | 'shock' | 'normal') => {
    soundEngine.playClick();
    if (type === 'acs') {
      setVitals({ bpSystolic: 158, bpDiastolic: 102, heartRate: 116, spO2: 90, respiratoryRate: 26, tempFahrenheit: 99.1, bloodGlucose: 184 });
    } else if (type === 'sepsis') {
      setVitals({ bpSystolic: 92, bpDiastolic: 58, heartRate: 132, spO2: 93, respiratoryRate: 30, tempFahrenheit: 103.4, bloodGlucose: 210 });
    } else if (type === 'shock') {
      setVitals({ bpSystolic: 78, bpDiastolic: 48, heartRate: 140, spO2: 88, respiratoryRate: 32, tempFahrenheit: 96.8, bloodGlucose: 95 });
    } else if (type === 'normal') {
      setVitals({ bpSystolic: 120, bpDiastolic: 80, heartRate: 72, spO2: 99, respiratoryRate: 16, tempFahrenheit: 98.6, bloodGlucose: 95 });
    }
  };

  const toggleIndicatorStatus = (id: string) => {
    soundEngine.playClick();
    setIndicators((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCritical: !item.isCritical } : item
      )
    );
  };

  const filteredIndicators = indicators.filter((ind) => {
    if (indicatorFilter === 'critical') return ind.isCritical;
    if (indicatorFilter === 'safe') return !ind.isCritical;
    return true;
  });

  const criticalCount = indicators.filter((i) => i.isCritical).length;
  const safeCount = indicators.filter((i) => !i.isCritical).length;

  return (
    <div className="space-y-6">
      {/* Top Banner: 5-Second Test Siren Alert + Dispatch Crash Cart */}
      <div className={`p-5 sm:p-6 rounded-3xl border shadow-2xl flex flex-wrap items-center justify-between gap-4 ${
        sirenActive
          ? 'bg-rose-950/90 border-rose-500 ring-4 ring-rose-500/50 animate-pulse text-white'
          : isDark
          ? 'bg-slate-900/90 border-rose-500/40 text-slate-100'
          : 'bg-white border-rose-300 text-slate-900 shadow-xl'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className={`p-3 rounded-2xl ${
            sirenActive ? 'bg-rose-600 text-white animate-bounce' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
          }`}>
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-600 text-white animate-pulse">
                LEVEL 1 RED FLAG PROTOCOL
              </span>
              {sirenActive && (
                <span className="text-xs font-mono font-black text-yellow-300 bg-yellow-950/80 px-2 py-0.5 rounded border border-yellow-500/50">
                  SIREN ACTIVE: {sirenRemainingSeconds}s
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-black tracking-tight mt-0.5">
              Emergency Clinical Triage & Autonomous Alert Engine
            </h3>
            <p className="text-xs text-slate-400">
              Active Patient: {patientName} • {criticalCount} Critical Red Flags Detected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Test Siren Alert Button (5 Seconds) */}
          <button
            type="button"
            onClick={handleTrigger5SecSiren}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 cursor-pointer transition-all shadow-lg ${
              sirenActive
                ? 'bg-yellow-400 text-slate-950 hover:bg-yellow-300 ring-2 ring-yellow-400'
                : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30'
            }`}
          >
            <Siren className={`w-4 h-4 ${sirenActive ? 'animate-spin text-slate-950' : ''}`} />
            <span>{sirenActive ? `Stop Siren (${sirenRemainingSeconds}s)` : 'Test Siren Alert (5s)'}</span>
          </button>

          {/* Dispatch Crash Cart (Opens Live Ambulance GPS Map) */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playSuccess();
              setIsAmbulanceModalOpen(true);
            }}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 text-white text-xs font-black flex items-center gap-2 cursor-pointer transition-all shadow-xl shadow-rose-600/30 ring-2 ring-rose-400/40"
          >
            <Truck className="w-4 h-4 animate-bounce" />
            <span>Dispatch 108 Crash Cart & Map</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: LIVE PATIENT VITAL TELEMETRY WITH FULL SLIDERS */}
      <div className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-rose-400 animate-pulse" />
            <h3 className="text-sm font-black uppercase tracking-wider">
              Live Patient Vital Telemetry Simulation (Adjustable Sliders)
            </h3>
          </div>

          {/* Quick Simulation Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">Simulate Preset:</span>
            <button
              type="button"
              onClick={() => applyPresetVitals('acs')}
              className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 cursor-pointer"
            >
              ACS / STEMI (Critical)
            </button>
            <button
              type="button"
              onClick={() => applyPresetVitals('sepsis')}
              className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 cursor-pointer"
            >
              Septic Shock
            </button>
            <button
              type="button"
              onClick={() => applyPresetVitals('shock')}
              className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 cursor-pointer"
            >
              Hypovolemic Shock
            </button>
            <button
              type="button"
              onClick={() => applyPresetVitals('normal')}
              className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 cursor-pointer"
            >
              Normal / Stable
            </button>
          </div>
        </div>

        {/* Vitals Grid with Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Blood Pressure */}
          <div className={`p-4 rounded-2xl border space-y-2 ${
            vitals.bpSystolic >= 140 || vitals.bpDiastolic >= 90
              ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
              : isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-400">Blood Pressure (NIBP)</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400">
                {vitals.bpSystolic >= 140 ? 'Stage-2 HTN' : 'Normal'}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-slate-100">
              {vitals.bpSystolic} / {vitals.bpDiastolic} <span className="text-xs text-slate-400 font-normal">mmHg</span>
            </div>
            <div>
              <label className="text-[9px] text-slate-400 block">Systolic: {vitals.bpSystolic}</label>
              <input
                type="range"
                min={80}
                max={220}
                value={vitals.bpSystolic}
                onChange={(e) => setVitals({ ...vitals, bpSystolic: Number(e.target.value) })}
                className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
            <div>
              <label className="text-[9px] text-slate-400 block">Diastolic: {vitals.bpDiastolic}</label>
              <input
                type="range"
                min={50}
                max={130}
                value={vitals.bpDiastolic}
                onChange={(e) => setVitals({ ...vitals, bpDiastolic: Number(e.target.value) })}
                className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Heart Rate */}
          <div className={`p-4 rounded-2xl border space-y-2 ${
            vitals.heartRate >= 100
              ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
              : isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-400">Heart Rate (ECG)</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400">
                {vitals.heartRate >= 100 ? 'Sinus Tachycardia' : 'Normal'}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-slate-100 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 animate-ping" />
              <span>{vitals.heartRate} <span className="text-xs text-slate-400 font-normal">BPM</span></span>
            </div>
            {/* ECG Pulse line */}
            <svg className="w-full h-6 text-rose-500" viewBox="0 0 100 24">
              <path d="M 0 12 L 20 12 L 25 2 L 30 22 L 35 12 L 50 12 L 55 2 L 60 22 L 65 12 L 100 12" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <input
              type="range"
              min={40}
              max={180}
              value={vitals.heartRate}
              onChange={(e) => setVitals({ ...vitals, heartRate: Number(e.target.value) })}
              className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* SpO2 Oxygen Saturation */}
          <div className={`p-4 rounded-2xl border space-y-2 ${
            vitals.spO2 < 92
              ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
              : isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-400">Oxygen Saturation (SpO2)</span>
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                vitals.spO2 < 92 ? 'bg-rose-500 text-white animate-pulse' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {vitals.spO2 < 92 ? 'Hypoxic Alert' : 'Adequate'}
              </span>
            </div>
            <div className="text-xl font-black font-mono text-slate-100 flex items-center gap-2">
              <Wind className="w-5 h-5 text-sky-400" />
              <span>{vitals.spO2} <span className="text-xs text-slate-400 font-normal">%</span></span>
            </div>
            <input
              type="range"
              min={70}
              max={100}
              value={vitals.spO2}
              onChange={(e) => setVitals({ ...vitals, spO2: Number(e.target.value) })}
              className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <span className="text-[9px] text-slate-400 block">Ambient Room Air Pulse Oximetry</span>
          </div>

          {/* Body Temperature & Glucose */}
          <div className={`p-4 rounded-2xl border space-y-2 ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-slate-400">Body Temp & Sugar</span>
              <span className="text-xs font-mono font-bold text-amber-400">{vitals.bloodGlucose} mg/dL</span>
            </div>
            <div className="text-xl font-black font-mono text-slate-100 flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-amber-400" />
              <span>{vitals.tempFahrenheit} <span className="text-xs text-slate-400 font-normal">°F</span></span>
            </div>
            <input
              type="range"
              min={96.0}
              max={104.0}
              step={0.1}
              value={vitals.tempFahrenheit}
              onChange={(e) => setVitals({ ...vitals, tempFahrenheit: Number(e.target.value) })}
              className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <span className="text-[9px] text-slate-400 block">Infrared Tympanic Telemetry Sensor</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: VERIFIED RED-FLAG DIAGNOSTIC INDICATORS (SAFE VS CRITICAL TOGGLE) */}
      <div className={`p-6 rounded-3xl border shadow-xl space-y-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-black uppercase tracking-wider">
              Verified Red-Flag Diagnostic Indicators
            </h3>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIndicatorFilter('all')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                indicatorFilter === 'all'
                  ? 'bg-slate-700 text-white'
                  : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
              }`}
            >
              All ({indicators.length})
            </button>
            <button
              type="button"
              onClick={() => setIndicatorFilter('critical')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                indicatorFilter === 'critical'
                  ? 'bg-rose-600 text-white'
                  : isDark ? 'bg-slate-800 text-rose-400' : 'bg-rose-50 text-rose-700'
              }`}
            >
              Critical Flags ({criticalCount})
            </button>
            <button
              type="button"
              onClick={() => setIndicatorFilter('safe')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                indicatorFilter === 'safe'
                  ? 'bg-emerald-600 text-white'
                  : isDark ? 'bg-slate-800 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              Safe / Cleared ({safeCount})
            </button>
          </div>
        </div>

        {/* Indicators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredIndicators.map((ind) => (
            <div
              key={ind.id}
              className={`p-4 rounded-2xl border flex items-start justify-between gap-3 transition-all ${
                ind.isCritical
                  ? isDark
                    ? 'bg-rose-950/40 border-rose-500/50 shadow-md shadow-rose-950/20'
                    : 'bg-rose-50/70 border-rose-300 shadow-xs'
                  : isDark
                  ? 'bg-emerald-950/30 border-emerald-500/40'
                  : 'bg-emerald-50/70 border-emerald-300'
              }`}
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    ind.isCritical ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
                  }`}>
                    {ind.isCritical ? '🚨 CRITICAL FLAG' : '✅ SAFE / CLEARED'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{ind.category}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-100">{ind.name}</h4>
                <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {ind.detail}
                </p>
              </div>

              {/* Toggle Safe / Critical Button */}
              <button
                type="button"
                onClick={() => toggleIndicatorStatus(ind.id)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shrink-0 transition-all cursor-pointer ${
                  ind.isCritical
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-rose-600 hover:bg-rose-500 text-white'
                }`}
              >
                {ind.isCritical ? 'Mark as Safe' : 'Flag as Critical'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Ambulance GPS Tracking Modal Component */}
      <AmbulanceTrackerModal
        isOpen={isAmbulanceModalOpen}
        onClose={() => setIsAmbulanceModalOpen(false)}
        patientName={patientName}
        patientLocation="District Hospital Kiosk Node 01, Patna"
        isDark={isDark}
      />
    </div>
  );
};
