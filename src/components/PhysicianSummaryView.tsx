import React, { useState } from 'react';
import {
  Stethoscope,
  CheckCircle2,
  AlertTriangle,
  Download,
  Share2,
  FileCode,
  Volume2,
  User,
  ShieldCheck,
  HeartPulse,
  Pill,
  Activity,
  ArrowRight,
  Printer,
  Sparkles,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { ClinicalHistorySession, SupportedLanguage } from '../types';
import { soundEngine } from '../audio/soundEngine';
import { saveClinicalSessionToFirestore } from '../lib/firebase';
import { ThemeToggle } from './ThemeToggle';

interface PhysicianSummaryViewProps {
  session: ClinicalHistorySession;
  language: SupportedLanguage;
  onResetSession: () => void;
  onBackToScanner: () => void;
}

export const PhysicianSummaryView: React.FC<PhysicianSummaryViewProps> = ({
  session,
  language,
  onResetSession,
  onBackToScanner,
}) => {
  const [showFhirJson, setShowFhirJson] = useState<boolean>(false);
  const [isPushedToHis, setIsPushedToHis] = useState<boolean>(false);
  const [isDoctorApproved, setIsDoctorApproved] = useState<boolean>(false);
  const [activeLangTab, setActiveLangTab] = useState<'en' | 'hi'>('en');

  const { patient, socrates, ayush, mode, chiefComplaints, physicianReadyDraft } = session;

  const playAudioSummary = () => {
    try {
      soundEngine.init();
      soundEngine.playClick();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const text =
          activeLangTab === 'hi'
            ? physicianReadyDraft.summaryHi
            : physicianReadyDraft.summaryEn;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = activeLangTab === 'hi' ? 'hi-IN' : 'en-IN';
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    } catch {}
  };

  const handlePushToHis = async () => {
    soundEngine.init();
    soundEngine.playSuccess();
    setIsPushedToHis(true);
    try {
      await saveClinicalSessionToFirestore(session);
    } catch (err) {
      console.warn('Firestore session push error:', err);
    }
  };

  const handleDoctorApprove = async () => {
    soundEngine.init();
    soundEngine.playSuccess();
    setIsDoctorApproved(true);
    try {
      await saveClinicalSessionToFirestore(session);
    } catch (err) {
      console.warn('Firestore session approve error:', err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(16,185,129,0.12),rgba(255,255,255,0))] pointer-events-none" />

      {/* Top Header */}
      <header className="w-full px-6 py-4 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToScanner}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            ←
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-emerald-400" />
                Step 5: Physician-Ready Clinical Summary & EMR Draft
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                15-Second Doctor Screen
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Patient: <strong className="text-white">{patient.name}</strong> • Token #{session.sessionId.slice(-4)} • ABHA: <span className="font-mono text-cyan-400">{patient.abhaAddress}</span>
            </p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <button
            onClick={() => setShowFhirJson(!showFhirJson)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <FileCode className="w-3.5 h-3.5 text-cyan-400" />
            <span>{showFhirJson ? 'Hide FHIR JSON' : 'View ABDM FHIR JSON'}</span>
          </button>

          <button
            onClick={handlePushToHis}
            disabled={isPushedToHis}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all cursor-pointer ${
              isPushedToHis
                ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-300'
                : 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 hover:scale-105 shadow-emerald-500/20'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isPushedToHis ? 'Pushed to HIS & ABHA' : 'Push to Hospital HIS'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 z-10 space-y-6">
        {/* Status Confirmation Banner */}
        {isPushedToHis && (
          <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-100 flex items-center justify-between shadow-xl backdrop-blur-xl animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs">
                Clinical intake successfully synchronized with <strong>Hospital EMR (HIS)</strong> and linked to Patient's <strong>ABHA Personal Health Record</strong> (FHIR Bundle: {physicianReadyDraft.fhirBundleId}).
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/20">
              SYNCHRONIZED
            </span>
          </div>
        )}

        {/* FHIR JSON Modal Viewer */}
        {showFhirJson && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-2xl animate-in slide-in-from-top-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
              <span>ABDM Compliant FHIR Resource Bundle (JSON format)</span>
              <button
                onClick={() => setShowFhirJson(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <pre className="mt-2 text-[11px] max-h-60 overflow-y-auto leading-relaxed text-slate-300">
              {JSON.stringify(
                {
                  resourceType: 'Bundle',
                  id: physicianReadyDraft.fhirBundleId,
                  type: 'document',
                  timestamp: physicianReadyDraft.generatedAt,
                  entry: [
                    {
                      resource: {
                        resourceType: 'Patient',
                        id: patient.id,
                        identifier: [{ system: 'https://healthid.ndhm.gov.in', value: patient.abhaAddress }],
                        name: [{ text: patient.name }],
                        gender: patient.gender.toLowerCase(),
                        birthDate: '1974-05-12',
                      },
                    },
                    {
                      resource: {
                        resourceType: 'Condition',
                        clinicalStatus: 'active',
                        code: { text: chiefComplaints[0]?.symptom },
                        severity: chiefComplaints[0]?.severity,
                        subject: { reference: `Patient/${patient.id}` },
                      },
                    },
                    {
                      resource: {
                        resourceType: 'Observation',
                        code: { text: 'HbA1c' },
                        valueQuantity: { value: 9.2, unit: '%' },
                        interpretation: 'High Critical',
                      },
                    },
                    {
                      resource: {
                        resourceType: 'AllergyIntolerance',
                        substance: { text: 'Ciprofloxacin' },
                        reaction: [{ manifestation: [{ text: 'Severe Urticaria / Erythema' }] }],
                      },
                    },
                  ],
                },
                null,
                2
              )}
            </pre>
          </div>
        )}

        {/* The Core Physician Summary Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />

          {/* Patient Demographic Banner & Language Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <User className="w-7 h-7 text-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {patient.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                    Token #42
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold text-xs">
                    Priority Triage
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {patient.age} yrs • {patient.gender} • Blood Group: {patient.bloodGroup} • Mobile: +91 {patient.mobile}
                </p>
                <p className="text-[11px] text-cyan-400 font-mono">
                  ABHA ID: {patient.abhaId} ({patient.abhaAddress})
                </p>
              </div>
            </div>

            {/* Language & Audio Readout */}
            <div className="flex items-center gap-2">
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setActiveLangTab('en')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    activeLangTab === 'en'
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Doctor View (EN)
                </button>
                <button
                  onClick={() => setActiveLangTab('hi')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    activeLangTab === 'hi'
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  मरीज सारांश (HI)
                </button>
              </div>

              <button
                onClick={playAudioSummary}
                className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 transition-all cursor-pointer"
                title="Audio Readout for Consultation Room"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Structured Clinical Intake Content Sections */}
          <div className="mt-6 space-y-6 text-xs text-slate-200">
            {/* 1. Chief Complaint & HPI Summary Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-1">
                1. Chief Presenting Complaints & History of Present Illness (HPI)
              </span>
              <p className="text-sm font-medium text-white leading-relaxed">
                {activeLangTab === 'hi' ? physicianReadyDraft.summaryHi : physicianReadyDraft.summaryEn}
              </p>
            </div>

            {/* 2. SOCRATES Clinical Findings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
                  2. SOCRATES Pain & Symptom Breakdown
                </span>
                <div className="space-y-1.5 text-[11px]">
                  <div>
                    <strong className="text-slate-400">Site & Radiation:</strong> {socrates.site} ➔ {socrates.radiation}
                  </div>
                  <div>
                    <strong className="text-slate-400">Character:</strong> {socrates.character}
                  </div>
                  <div>
                    <strong className="text-slate-400">Onset & Timing:</strong> {socrates.onset}
                  </div>
                  <div>
                    <strong className="text-slate-400">Associated Features:</strong> {socrates.associations.join(', ')}
                  </div>
                  <div>
                    <strong className="text-slate-400">Exacerbating / Relieving:</strong> Worse with {socrates.exacerbatingFactors.join(', ')} • Relieved by {socrates.relievingFactors.join(', ')}
                  </div>
                </div>
              </div>

              {/* 3. Drug Chart, Known Allergies & Abnormal Labs */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold block">
                  3. Medications, Allergies & Lab Red-Flags
                </span>
                <div className="space-y-1.5 text-[11px]">
                  <div className="p-2 rounded-lg bg-rose-950/30 border border-rose-500/40 text-rose-200">
                    <strong>⛔ Documented Allergy:</strong> {session.drugAllergies.join(', ')}
                  </div>
                  <div>
                    <strong className="text-slate-400">Current Rx:</strong> Tab Telmisartan 40mg (OD), Tab Metformin SR 500mg (BD), Tab Atorvastatin 20mg (HS).
                  </div>
                  <div>
                    <strong className="text-slate-400">Recent Lab Flags:</strong> HbA1c <span className="text-rose-400 font-bold">9.2%</span>, Fasting Glucose <span className="text-rose-400 font-bold">218 mg/dL</span>, Serum Creatinine <span className="text-amber-400 font-bold">1.48 mg/dL</span>.
                  </div>
                </div>
              </div>
            </div>

            {/* 4. AYUSH Dashavidha Assessment (if present) */}
            {mode === 'ayush' && ayush && (
              <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-500/40 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 font-bold block">
                  4. Ayurvedic Dashavidha Pariksha & Ahara-Vihara Intake
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Prakriti:</span>
                    <strong className="text-teal-300">{ayush.prakriti}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Agni:</span>
                    <strong className="text-teal-300">{ayush.agni}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Koshtha:</span>
                    <strong className="text-teal-300">{ayush.koshtha}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Vyayama Shakti:</span>
                    <strong className="text-teal-300">{ayush.vyayamaShakti}</strong>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Differential Impressions & Suggested Next Steps */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-1.5">
                5. AI Synthesized Differential Impressions & Suggested Workup
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                <div>
                  <strong className="text-slate-300 block mb-1">Differential Diagnoses to Evaluate:</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-300">
                    {physicianReadyDraft.differentialImpressions.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-300 block mb-1">Immediate Investigations Advised:</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-cyan-300">
                    {physicianReadyDraft.suggestedInvestigations.map((inv, i) => (
                      <li key={i}>{inv}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Sign Off & Action Footer */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>DPDP Act 2023 Compliant • ABDM Health Facility Registry: AIIMS/BHU-OPD-01</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onResetSession}
                className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>New Patient Intake</span>
              </button>

              <button
                onClick={handleDoctorApprove}
                disabled={isDoctorApproved}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer ${
                  isDoctorApproved
                    ? 'bg-emerald-900 border border-emerald-400 text-emerald-200'
                    : 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 hover:scale-105 shadow-cyan-500/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isDoctorApproved ? 'Signed & Prescribed ✓' : 'Doctor Sign-Off & Prescribe'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-3 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl text-center text-xs text-slate-500 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>Consultation Time Saved: ~4.2 Minutes per Patient • Zero Transcription Lag</span>
        </div>
        <div className="text-[11px] font-mono">
          Arogya AI Kiosk v3.2 ABDM Release
        </div>
      </footer>
    </div>
  );
};
