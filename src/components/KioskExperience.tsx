import React, { useState, useEffect } from 'react';
import {
  Activity,
  Heart,
  Dna,
  ShieldCheck,
  Zap,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  User,
  Fingerprint,
  Thermometer,
  Wind,
  Layers,
  ChevronRight,
  Printer,
  Download,
  Stethoscope,
  RefreshCw,
} from 'lucide-react';
import { VitalsData, SymptomRecord } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface KioskExperienceProps {
  onBackToIntro: () => void;
}

export const KioskExperience: React.FC<KioskExperienceProps> = ({ onBackToIntro }) => {
  const [activeTab, setActiveTab] = useState<'vitals' | 'triage' | 'genomics' | 'report'>('vitals');
  const [isScanningVitals, setIsScanningVitals] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Vitals State
  const [vitals, setVitals] = useState<VitalsData>({
    heartRate: 72,
    spo2: 99,
    bloodPressure: '118/78',
    respiratoryRate: 16,
    temperature: 98.6,
    stressLevel: 'Low',
    dnaIntegrity: 99.8,
    neuralSync: 98.4,
  });

  // Triage state
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['s1']);
  const [customSymptom, setCustomSymptom] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    triageLevel: 'Routine' | 'Moderate' | 'Urgent';
    summary: string;
    differential: string[];
    recommendations: string[];
  } | null>({
    triageLevel: 'Routine',
    summary: 'Clinical indicators within optimal baseline. Minor localized tension noted; low risk profile.',
    differential: ['Tension Cephalea (Low)', 'Circadian Rhythm Strain', 'Hydration Imbalance'],
    recommendations: [
      'Increase electrolyte hydration by 500mL',
      '20-minute ergonomic posture break',
      'Schedule follow-up if discomfort persists >48 hours',
    ],
  });

  const symptomPresets: SymptomRecord[] = [
    { id: 's1', name: 'Mild Tension Headache', category: 'neurological', severity: 'Mild' },
    { id: 's2', name: 'Post-Exertion Palpitations', category: 'cardiovascular', severity: 'Moderate' },
    { id: 's3', name: 'Dry Seasonal Cough', category: 'respiratory', severity: 'Mild' },
    { id: 's4', name: 'Ocular Fatigue & Screen Strain', category: 'general', severity: 'Mild' },
    { id: 's5', name: 'Acute Joint Stiffness', category: 'general', severity: 'Moderate' },
    { id: 's6', name: 'Shortness of Breath on Incline', category: 'cardiovascular', severity: 'Severe' },
  ];

  // Optical Biometric Scan Simulation
  const handleStartVitalsScan = () => {
    soundEngine.playWhoosh(1.2);
    setIsScanningVitals(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanningVitals(false);
          soundEngine.playImpact();
          // Generate realistic updated readings
          setVitals({
            heartRate: Math.floor(68 + Math.random() * 10),
            spo2: Math.floor(98 + Math.random() * 2),
            bloodPressure: `${Math.floor(115 + Math.random() * 8)}/${Math.floor(74 + Math.random() * 6)}`,
            respiratoryRate: Math.floor(14 + Math.random() * 4),
            temperature: +(98.4 + Math.random() * 0.4).toFixed(1),
            stressLevel: 'Low',
            dnaIntegrity: +(99.6 + Math.random() * 0.3).toFixed(1),
            neuralSync: +(98.0 + Math.random() * 1.5).toFixed(1),
          });
          return 100;
        }
        return prev + 4;
      });
    }, 80);
  };

  const handleSymptomToggle = (id: string) => {
    soundEngine.playClick();
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRunAITriage = () => {
    soundEngine.playDigitalChime();
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      const isUrgent = selectedSymptoms.includes('s6');
      setAnalysisResult({
        triageLevel: isUrgent ? 'Urgent' : selectedSymptoms.length > 2 ? 'Moderate' : 'Routine',
        summary: isUrgent
          ? 'Cardiorespiratory exertion detected. Immediate physician review recommended.'
          : 'Multivariate AI diagnostic scan complete. Homeostatic balance verified.',
        differential: isUrgent
          ? ['Cardiovascular Exertion Dyspnea', 'Bronchial Spasm', 'Sub-acute Arrhythmia']
          : ['Benign Tension / Myofascial Strain', 'Dehydration Fatigue', 'Circadian Phase Shift'],
        recommendations: isUrgent
          ? ['Immediate in-clinic ECG telemetry review', 'Rest in upright Fowler position', 'Consult on-call cardiologist']
          : [
              'Daily hydration target 2.5 Liters',
              'Magnesium glycinate dietary supplement',
              'Monitor resting heart-rate profile via Arogya Bio-Hub',
            ],
      });
    }, 1200);
  };

  return (
    <div className="relative w-full h-full min-h-screen bg-[#030712] text-slate-100 p-4 sm:p-8 flex flex-col justify-between overflow-y-auto tech-grid">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              soundEngine.playWhoosh(1.5);
              onBackToIntro();
            }}
            className="px-3.5 py-2 rounded-xl glass-panel text-xs text-cyan-300 hover:text-white hover:border-cyan-400 flex items-center gap-2 transition-all cursor-pointer shadow-glow-cyan"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-heading font-medium">RETURN TO 3D CINEMATIC INTRO</span>
          </button>

          <div className="h-6 w-[1px] bg-slate-800" />

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-xl text-white">AROGYA AI</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono-tech">
                STATION ID #AR-9401
              </span>
            </div>
            <p className="text-xs text-slate-400 font-heading">
              Autonomous Quantum Clinical Triage & Biometric Station
            </p>
          </div>
        </div>

        {/* Patient Profile Chip */}
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl border border-cyan-500/20">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <User className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-heading font-bold text-white">Subject #882-Delta</div>
            <div className="text-[10px] font-mono-tech text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>BIOMETRIC SCAN ACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 my-6 overflow-x-auto pb-2">
        {[
          { id: 'vitals', label: 'Biometric Telemetry', icon: <Activity className="w-4 h-4" /> },
          { id: 'triage', label: 'AI Symptom Diagnostic', icon: <Stethoscope className="w-4 h-4" /> },
          { id: 'genomics', label: 'Genomic Blueprint', icon: <Dna className="w-4 h-4" /> },
          { id: 'report', label: 'Clinical Triage Report', icon: <FileText className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              soundEngine.playClick();
              setActiveTab(tab.id as typeof activeTab);
            }}
            className={`px-4 py-2.5 rounded-xl font-heading text-xs font-semibold flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-glow-cyan'
                : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/40'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Tab Content */}
      <div className="flex-1">
        {/* TAB 1: BIOMETRIC VITALS */}
        {activeTab === 'vitals' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Vitals Cards */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {/* Heart Rate */}
                <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 relative overflow-hidden">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-mono-tech text-slate-400 uppercase">HEART RATE</span>
                    <Heart className="w-4 h-4 text-cyan-400 animate-pulse" />
                  </div>
                  <div className="text-3xl font-display font-black text-white glow-cyan">
                    {vitals.heartRate} <span className="text-xs font-mono-tech text-cyan-400 font-normal">BPM</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1 font-mono-tech">
                    <CheckCircle2 className="w-3 h-3" /> Sinus Normal Rhythm
                  </div>
                </div>

                {/* SpO2 */}
                <div className="glass-panel p-4 rounded-2xl border border-emerald-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-mono-tech text-slate-400 uppercase">SpO2 OXYGEN</span>
                    <Wind className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-display font-black text-white glow-emerald">
                    {vitals.spo2}%
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-2 font-mono-tech">
                    Optimal Perfusion
                  </div>
                </div>

                {/* Blood Pressure */}
                <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-mono-tech text-slate-400 uppercase">PRESSURE</span>
                    <Activity className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-3xl font-display font-black text-white">
                    {vitals.bloodPressure}
                  </div>
                  <div className="text-[10px] text-cyan-400 mt-2 font-mono-tech">
                    Normotensive Range
                  </div>
                </div>

                {/* Temperature */}
                <div className="glass-panel p-4 rounded-2xl border border-purple-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[11px] font-mono-tech text-slate-400 uppercase">CORE TEMP</span>
                    <Thermometer className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-3xl font-display font-black text-white">
                    {vitals.temperature}°F
                  </div>
                  <div className="text-[10px] text-purple-300 mt-2 font-mono-tech">
                    Afebrile State
                  </div>
                </div>
              </div>

              {/* Dynamic Live ECG Monitor Graph */}
              <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    <span className="font-heading font-bold text-sm text-white">
                      CONTINUOUS LEAD-II ECG WAVEFORM
                    </span>
                  </div>
                  <div className="text-xs font-mono-tech text-cyan-400 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>25 mm/s | 10 mm/mV</span>
                  </div>
                </div>

                {/* Animated ECG SVG Ribbon */}
                <div className="relative h-28 w-full bg-black/40 rounded-xl overflow-hidden border border-cyan-500/20 flex items-center">
                  <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 100">
                    <defs>
                      <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.2" />
                        <stop offset="80%" stopColor="#00F5D4" stopOpacity="1" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 245, 212, 0.08)" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    {/* ECG Path */}
                    <path
                      d="M 0,50 L 50,50 L 60,45 L 70,55 L 80,50 L 90,50 L 95,20 L 100,80 L 105,10 L 110,50 L 130,50 L 140,40 L 155,50 L 200,50 L 250,50 L 260,45 L 270,55 L 280,50 L 290,50 L 295,20 L 300,80 L 305,10 L 310,50 L 330,50 L 340,40 L 355,50 L 400,50 L 450,50 L 460,45 L 470,55 L 480,50 L 490,50 L 495,20 L 500,80 L 505,10 L 510,50 L 530,50 L 540,40 L 555,50 L 600,50 L 650,50 L 660,45 L 670,55 L 680,50 L 690,50 L 695,20 L 700,80 L 705,10 L 710,50 L 730,50 L 740,40 L 755,50 L 800,50"
                      fill="none"
                      stroke="url(#ecgGrad)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column: Optical Biometric Touch Scanner */}
            <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 flex flex-col justify-between items-center text-center">
              <div>
                <div className="flex items-center justify-center gap-2 text-cyan-300 mb-2">
                  <Fingerprint className="w-5 h-5 text-cyan-400" />
                  <span className="font-heading font-bold text-sm">OPTICAL BIOMETRIC SENSOR</span>
                </div>
                <p className="text-xs text-slate-400">
                  Place finger or click below to initiate deep multi-spectral vital sign recalibration.
                </p>
              </div>

              {/* Interactive Biometric Button */}
              <button
                onClick={handleStartVitalsScan}
                disabled={isScanningVitals}
                className={`relative my-6 w-32 h-32 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                  isScanningVitals
                    ? 'border-emerald-400 bg-emerald-500/20 shadow-glow-emerald animate-pulse'
                    : 'border-cyan-400/60 bg-cyan-500/10 hover:border-cyan-400 hover:shadow-glow-cyan'
                }`}
              >
                <Fingerprint
                  className={`w-14 h-14 transition-all duration-300 ${
                    isScanningVitals ? 'text-emerald-300 scale-110' : 'text-cyan-400'
                  }`}
                />
                {isScanningVitals && (
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-300 border-t-transparent animate-spin" />
                )}
              </button>

              <div className="w-full">
                {isScanningVitals ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono-tech text-emerald-400">
                      <span>SPECTRAL SCANNING...</span>
                      <span>{scanProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-75"
                        style={{ width: `${scanProgress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleStartVitalsScan}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-heading font-bold text-xs shadow-glow-cyan cursor-pointer"
                  >
                    TRIGGER RE-SCAN
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI SYMPTOM TRIAGE */}
        {activeTab === 'triage' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Symptom Selector */}
            <div className="lg:col-span-1 glass-panel p-5 rounded-2xl border border-cyan-500/20 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-sm text-white mb-1">
                  Select Patient Presenting Symptoms
                </h3>
                <p className="text-xs text-slate-400">
                  Select one or more clinical observations for multi-modal differential triage.
                </p>
              </div>

              <div className="space-y-2">
                {symptomPresets.map((sym) => {
                  const isSelected = selectedSymptoms.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      onClick={() => handleSymptomToggle(sym.id)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-glow-cyan'
                          : 'bg-black/30 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-xs font-heading">{sym.name}</span>
                      <span
                        className={`text-[10px] font-mono-tech px-2 py-0.5 rounded-full ${
                          sym.severity === 'Severe'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                            : sym.severity === 'Moderate'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        }`}
                      >
                        {sym.severity}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleRunAITriage}
                disabled={isAnalyzing}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-heading font-bold text-xs shadow-glow-cyan hover:shadow-glow-emerald flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>SYNTHESIZING DIAGNOSTIC...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>RUN AI CLINICAL TRIAGE</span>
                  </>
                )}
              </button>
            </div>

            {/* Right: AI Differential Output */}
            <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-cyan-500/30 space-y-6">
              {analysisResult && (
                <>
                  <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20">
                    <div>
                      <span className="text-xs font-mono-tech text-slate-400">TRIAGE CLASSIFICATION</span>
                      <div className="flex items-center gap-3 mt-1">
                        <span
                          className={`text-sm font-heading font-bold px-3 py-1 rounded-lg ${
                            analysisResult.triageLevel === 'Urgent'
                              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                              : analysisResult.triageLevel === 'Moderate'
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          }`}
                        >
                          {analysisResult.triageLevel.toUpperCase()} PRIORITY
                        </span>
                        <span className="text-xs text-slate-300 font-heading">
                          Confidence Index: 98.4%
                        </span>
                      </div>
                    </div>

                    <ShieldCheck className="w-8 h-8 text-cyan-400" />
                  </div>

                  {/* Summary */}
                  <div>
                    <h4 className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider mb-2">
                      CLINICAL SYNTHESIS
                    </h4>
                    <p className="text-sm text-slate-200 font-heading bg-black/30 p-4 rounded-xl border border-slate-800">
                      {analysisResult.summary}
                    </p>
                  </div>

                  {/* Differential Diagnoses */}
                  <div>
                    <h4 className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider mb-2">
                      DIFFERENTIAL PROBABILITIES
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {analysisResult.differential.map((diff, idx) => (
                        <div
                          key={idx}
                          className="glass-panel p-3 rounded-xl border border-cyan-500/20 text-xs font-heading text-slate-200 flex items-center gap-2"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{diff}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actionable Recommendations */}
                  <div>
                    <h4 className="text-xs font-mono-tech text-emerald-400 uppercase tracking-wider mb-2">
                      RECOMMENDED CLINICAL PROTOCOL
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.recommendations.map((rec, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-heading text-emerald-200 flex items-center gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span>{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: GENOMICS */}
        {activeTab === 'genomics' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-cyan-500/30 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-cyan-500/20">
                <div>
                  <h3 className="font-heading font-bold text-base text-white">
                    Holographic Genomic Blueprint & Cellular Longevity
                  </h3>
                  <p className="text-xs text-slate-400 font-mono-tech">
                    CHROMOSOME ARRAY #04-HG38 // LATTICE INTEGRITY: 99.8%
                  </p>
                </div>
                <Dna className="w-7 h-7 text-cyan-400 animate-pulse" />
              </div>

              {/* DNA Base Pairs sequence simulator */}
              <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 font-mono-tech text-xs space-y-3">
                <div className="flex justify-between text-slate-400">
                  <span>ACTIVE SEQUENCING LOCUS</span>
                  <span className="text-cyan-400">TELOMERE STRAND [5' -&gt; 3']</span>
                </div>
                <div className="grid grid-cols-8 gap-2 text-center font-bold">
                  {['A-T', 'G-C', 'C-G', 'T-A', 'A-T', 'G-C', 'A-T', 'C-G'].map((bp, i) => (
                    <div
                      key={i}
                      className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30 transition-all cursor-pointer"
                    >
                      <div className="text-[10px] text-slate-400">{`0${i + 1}`}</div>
                      <div className="text-sm">{bp}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Biomarkers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-panel p-4 rounded-xl border border-emerald-500/20">
                  <span className="text-[11px] font-mono-tech text-slate-400">CARDIO RESILIENCE</span>
                  <div className="text-2xl font-display font-black text-emerald-400 mt-1">94%</div>
                  <div className="text-[10px] text-slate-400 mt-1">Low ApoE4 predisposition</div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-cyan-500/20">
                  <span className="text-[11px] font-mono-tech text-slate-400">METABOLIC EFFICIENCY</span>
                  <div className="text-2xl font-display font-black text-cyan-400 mt-1">88%</div>
                  <div className="text-[10px] text-slate-400 mt-1">Normal glycemic sensitivity</div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-purple-500/20">
                  <span className="text-[11px] font-mono-tech text-slate-400">CELLULAR REPAIR RATE</span>
                  <div className="text-2xl font-display font-black text-purple-300 mt-1">96%</div>
                  <div className="text-[10px] text-slate-400 mt-1">High mitochondrial turnover</div>
                </div>
              </div>
            </div>

            {/* Right: Epigenetic Advisory */}
            <div className="glass-panel p-6 rounded-2xl border border-cyan-500/20 space-y-4">
              <h4 className="font-heading font-bold text-sm text-white">
                Epigenetic Optimization Markers
              </h4>
              <p className="text-xs text-slate-400">
                Continuous biometric calibration calculates individual micro-nutrient absorption rates and oxidative stress indices.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3 rounded-xl bg-black/30 border border-slate-800 text-xs">
                  <div className="text-cyan-400 font-bold mb-1">MTHFR Gene Methylation</div>
                  <div className="text-slate-300">Optimal enzymatic conversion. Standard folate intake recommended.</div>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-slate-800 text-xs">
                  <div className="text-emerald-400 font-bold mb-1">SOD2 Superoxide Dismutase</div>
                  <div className="text-slate-300">High antioxidant synthesis capacity. Low oxidative stress state.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CLINICAL TRIAGE REPORT */}
        {activeTab === 'report' && (
          <div className="max-w-3xl mx-auto glass-panel p-8 rounded-2xl border border-cyan-500/30 space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-cyan-500/20">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-cyan-400" />
                <div>
                  <h3 className="font-display font-bold text-lg text-white">AROGYA AI DIAGNOSTIC REPORT</h3>
                  <p className="text-xs font-mono-tech text-slate-400">
                    RECORD HASH: #AK-2026-9921-X // ENCRYPTED CLINICAL SUMMARY
                  </p>
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/30 text-xs font-heading font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>PRINT REPORT</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 bg-black/30 p-4 rounded-xl border border-slate-800 text-xs font-heading">
              <div>
                <span className="text-slate-400 text-[10px]">PATIENT ID</span>
                <div className="font-bold text-white">#882-Delta</div>
              </div>
              <div>
                <span className="text-slate-400 text-[10px]">TIMESTAMP</span>
                <div className="font-bold text-white">2026-08-21 20:35</div>
              </div>
              <div>
                <span className="text-slate-400 text-[10px]">STATION</span>
                <div className="font-bold text-white">Arogya AI Kiosk #01</div>
              </div>
              <div>
                <span className="text-slate-400 text-[10px]">TRIAGE STATUS</span>
                <div className="font-bold text-emerald-400">OPTIMAL / CLEARED</div>
              </div>
            </div>

            <div className="space-y-3 text-xs font-heading">
              <h4 className="font-bold text-cyan-400 uppercase tracking-wider font-mono-tech">
                Physiological Summary
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Vital signs indicate stable hemodynamic stability with resting pulse at {vitals.heartRate} BPM,
                SpO2 at {vitals.spo2}%, arterial pressure at {vitals.bloodPressure} mmHg, and core temperature at {vitals.temperature}°F.
                Genomic telomere integrity stands at {vitals.dnaIntegrity}%.
              </p>
            </div>

            <div className="pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs text-slate-400 font-mono-tech">
              <span>AUTHENTICATED BY AROGYA QUANTUM MEDICAL CORE</span>
              <span className="text-emerald-400">VERIFIED ✓</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="mt-8 pt-4 border-t border-cyan-500/15 flex flex-wrap items-center justify-between text-xs text-slate-500 font-mono-tech">
        <span>AROGYA AI KIOSK INTERFACE // NEXT-GEN QUANTUM CLINICAL SYSTEM</span>
        <span>HYPER-REALISTIC OCTANE 8K ENGINE READY</span>
      </div>
    </div>
  );
};
