import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Activity, Heart, Thermometer, ShieldCheck, Cpu, 
  FileCheck, Download, RefreshCw, CheckCircle, Sparkles, User, AlertCircle
} from 'lucide-react';
import { LandingTheme, LiveVitalsSimulation } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface LiveKioskSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  theme: LandingTheme;
}

export const LiveKioskSimulator: React.FC<LiveKioskSimulatorProps> = ({
  isOpen,
  onClose,
  theme,
}) => {
  const [step, setStep] = useState<'idle' | 'calibrating' | 'scanning_vitals' | 'analyzing_ai' | 'report_ready'>('idle');
  const [progress, setProgress] = useState(0);
  const [patientName, setPatientName] = useState('Alex Morgan');
  const [selectedSymptom, setSelectedSymptom] = useState('Routine Checkup & Mild Fatigue');

  const [simulatedVitals, setSimulatedVitals] = useState<LiveVitalsSimulation>({
    heartRate: 72,
    hrv: 64,
    spo2: 99,
    bloodPressureSystolic: 118,
    bloodPressureDiastolic: 76,
    respiratoryRate: 15,
    coreTemperature: 36.8,
    cardiacOutput: 5.4,
    neuralAlphaWave: 88,
    cellularEnergyScore: 94,
    triageGrade: 'Class-I (Optimal)',
  });

  const isPearl = theme === 'pearl_teal';

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'calibrating') {
      soundEngine.playWhoosh();
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setStep('scanning_vitals');
            soundEngine.playBeep();
            return 0;
          }
          return prev + 12;
        });
      }, 100);
    } else if (step === 'scanning_vitals') {
      soundEngine.playHeartbeat();
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setStep('analyzing_ai');
            soundEngine.playBeep();
            return 0;
          }
          return prev + 8;
        });
      }, 120);
    } else if (step === 'analyzing_ai') {
      soundEngine.playWhoosh();
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setStep('report_ready');
            soundEngine.playSuccess();
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [step]);

  if (!isOpen) return null;

  const startCheckup = () => {
    soundEngine.playClick();
    setProgress(0);
    setStep('calibrating');
  };

  const resetCheckup = () => {
    soundEngine.playClick();
    setStep('idle');
    setProgress(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl p-6 sm:p-8 ${
          isPearl
            ? 'bg-white/95 text-slate-900 border border-slate-200 shadow-2xl'
            : 'bg-slate-900/95 text-slate-100 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-cyan-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-cyan-500/30">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold">
                Arogya AI Kiosk Virtual Terminal
              </h3>
              <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                KIOSK NODE #AROGYA-9042 • TOUCHLESS CLINICAL DIAGNOSTICS
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container */}
        <div className="mt-6">
          {step === 'idle' && (
            <div className="space-y-6">
              <div
                className={`p-6 rounded-2xl border ${
                  isPearl
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-slate-800/60 border-cyan-500/20'
                }`}
              >
                <h4 className="text-lg font-bold mb-2">Simulate Patient Kiosk Session</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                  Test the touchless 60-second autonomous checkup protocol. The AI Kiosk integrates computer vision thermography, photoplethysmography (PPG), acoustic digital auscultation, and multi-modal AI clinical triage.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1.5">
                      PATIENT NAME / ID
                    </label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        isPearl
                          ? 'bg-white border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-700 text-slate-100'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1.5">
                      REPORTED SYMPTOM / REASON FOR VISIT
                    </label>
                    <select
                      value={selectedSymptom}
                      onChange={(e) => setSelectedSymptom(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        isPearl
                          ? 'bg-white border-slate-300 text-slate-900'
                          : 'bg-slate-900 border-slate-700 text-slate-100'
                      }`}
                    >
                      <option value="Routine Checkup & Mild Fatigue">Routine Checkup & Mild Fatigue</option>
                      <option value="Cardiovascular Palpitations">Cardiovascular Palpitations</option>
                      <option value="Seasonal Respiratory Cough">Seasonal Respiratory Cough</option>
                      <option value="Post-Workout Stress & BP Screening">Post-Workout Stress & BP Screening</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Steps preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-center">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-500 flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
                  <div className="font-semibold text-sm">LiDAR & Thermal Scan</div>
                  <div className="text-xs text-slate-400 mt-1">Touchless optical vitals & face perfusion</div>
                </div>
                <div className="p-4 rounded-2xl border border-teal-500/20 bg-teal-500/5 text-center">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-500 flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
                  <div className="font-semibold text-sm">Acoustic Auscultation</div>
                  <div className="text-xs text-slate-400 mt-1">AI heart & lung sound analysis</div>
                </div>
                <div className="p-4 rounded-2xl border border-blue-500/20 bg-blue-500/5 text-center">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
                  <div className="font-semibold text-sm">Instant Triage & PDF</div>
                  <div className="text-xs text-slate-400 mt-1">EHR export & physician routing</div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={startCheckup}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 shadow-lg shadow-cyan-500/25 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Begin Autonomous Checkup</span>
                </button>
              </div>
            </div>
          )}

          {(step === 'calibrating' || step === 'scanning_vitals' || step === 'analyzing_ai') && (
            <div className="py-8 text-center space-y-6">
              <div className="w-20 h-20 rounded-full border-4 border-cyan-500/30 border-t-cyan-400 animate-spin mx-auto flex items-center justify-center">
                <Activity className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>

              <div>
                <h4 className="text-2xl font-bold font-display">
                  {step === 'calibrating' && 'Calibrating Multi-Spectral Sensors...'}
                  {step === 'scanning_vitals' && 'Scanning Holographic Vitals & PPG Perfusion...'}
                  {step === 'analyzing_ai' && 'Synthesizing Multi-Modal Clinical Differential...'}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  {step === 'calibrating' && 'Adjusting ambient optical filters and baseline thermography.'}
                  {step === 'scanning_vitals' && 'Capturing pulse wave velocity, 12-lead ECG vector, and respiratory rhythm.'}
                  {step === 'analyzing_ai' && 'Cross-referencing 38M+ medical datasets for clinical triage classification.'}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="max-w-md mx-auto">
                <div className="flex justify-between text-xs font-mono text-cyan-400 mb-1.5">
                  <span>PROGRESS</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-cyan-500/30">
                  <div
                    className="h-full bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 'report_ready' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle className="w-5 h-5" />
                  <span>Autonomous Checkup Complete — Triage Grade: {simulatedVitals.triageGrade}</span>
                </div>
                <span className="text-xs font-mono">CODE: #AROGYA-99.78</span>
              </div>

              {/* Vitals Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/70 border-cyan-500/20'}`}>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Heart className="w-4 h-4 text-red-400" />
                    <span>Heart Rate</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-cyan-500">{simulatedVitals.heartRate} <span className="text-xs text-slate-400">BPM</span></div>
                  <div className="text-[11px] text-emerald-500 font-semibold mt-1">Normal Sinus Rhythm</div>
                </div>

                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/70 border-cyan-500/20'}`}>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Activity className="w-4 h-4 text-teal-400" />
                    <span>Blood Pressure</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-teal-500">{simulatedVitals.bloodPressureSystolic}/{simulatedVitals.bloodPressureDiastolic} <span className="text-xs text-slate-400">mmHg</span></div>
                  <div className="text-[11px] text-emerald-500 font-semibold mt-1">Optimal Normotensive</div>
                </div>

                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/70 border-cyan-500/20'}`}>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Thermometer className="w-4 h-4 text-orange-400" />
                    <span>Temperature</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-orange-500">{simulatedVitals.coreTemperature}° <span className="text-xs text-slate-400">C</span></div>
                  <div className="text-[11px] text-emerald-500 font-semibold mt-1">Afebrile (Normal)</div>
                </div>

                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/70 border-cyan-500/20'}`}>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    <span>SpO2 & HRV</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-sky-500">{simulatedVitals.spo2}% <span className="text-xs text-slate-400">/ {simulatedVitals.hrv}ms</span></div>
                  <div className="text-[11px] text-emerald-500 font-semibold mt-1">High Vagal Tone</div>
                </div>
              </div>

              {/* AI Clinical Summary */}
              <div className={`p-5 rounded-2xl border ${isPearl ? 'bg-cyan-50/70 border-cyan-200 text-slate-800' : 'bg-cyan-950/40 border-cyan-500/30 text-slate-200'}`}>
                <h5 className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <FileCheck className="w-4 h-4" />
                  Gemini Multi-Modal Clinical Impression
                </h5>
                <p className="text-sm leading-relaxed">
                  Patient <strong className="text-cyan-700 dark:text-cyan-300">{patientName}</strong> evaluated for <em>"{selectedSymptom}"</em>. All hemodynamic and acoustic cardiovascular parameters reside securely within healthy biological baselines. No acute cardiac murmur or pulmonary congestion detected. Recommendations: continue hydration, monitor sleep hygiene, and maintain standard annual preventive screening.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-cyan-500/20">
                <button
                  onClick={resetCheckup}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Run Another Checkup</span>
                </button>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      soundEngine.playSuccess();
                      alert('Diagnostic report successfully generated! Instant EHR sync sent to Epic / Cerner bridge.');
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 shadow-md shadow-cyan-500/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Clinical PDF & EHR Sync</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
