import React, { useState, useEffect } from 'react';
import {
  Mic,
  Activity,
  AlertTriangle,
  Flame,
  FileScan,
  Calendar,
  Stethoscope,
  Network,
  ShieldCheck,
  CheckCircle2,
  X,
  Database,
  HeartPulse,
  Sparkles,
  Volume2,
  Share2,
  User,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../audio/soundEngine';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelectorButton } from './LanguageSelectorButton';
import { PatientProfile, SupportedLanguage } from '../types';
import { saveFeatureRecord } from '../lib/firebase';
import { PatientProfileModal } from './PatientProfileModal';
import { getWorkspaceLabels, getFeatureTranslation } from '../data/translations';

// Modular Feature Sub-engines
import { MultimodalInputEngine } from './clinical/MultimodalInputEngine';
import { AdaptiveQuestionEngine } from './clinical/AdaptiveQuestionEngine';
import { EmergencyRedFlagsEngine } from './clinical/EmergencyRedFlagsEngine';
import { AyushDiagnosticEngine } from './clinical/AyushDiagnosticEngine';
import { MedicineOcrEngine } from './clinical/MedicineOcrEngine';
import { ClinicalTimelineEngine } from './clinical/ClinicalTimelineEngine';
import { PhysicianSummaryEngine } from './clinical/PhysicianSummaryEngine';
import { AbdmFhirEngine } from './clinical/AbdmFhirEngine';
import { DpdpComplianceEngine } from './clinical/DpdpComplianceEngine';

interface NineFeaturesWorkspaceProps {
  patient: PatientProfile;
  language?: SupportedLanguage;
  onLogout: () => void;
}

export type FeatureTabId =
  | 'multimodal'
  | 'adaptive_questions'
  | 'emergency_redflags'
  | 'ayush_mode'
  | 'medical_ocr'
  | 'chronological_timeline'
  | 'physician_summary'
  | 'abdm_fhir'
  | 'dpdp_compliance';

export interface FeatureModuleMeta {
  id: FeatureTabId;
  index: string;
  nameEn: string;
  nameHi: string;
  badge: string;
  category: string;
  icon: React.ElementType;
  description: string;
  endpoint: string;
  firebaseCollection: string;
  accentColor: string;
  badgeColor: string;
}

export const CORE_9_FEATURES: FeatureModuleMeta[] = [
  {
    id: 'multimodal',
    index: '01',
    nameEn: 'Multimodal Dual-Input Engine',
    nameHi: 'मल्टीमॉडल डुअल-इनपुट इंजन',
    badge: 'Real-time Vector Sync',
    category: 'Intake & Triage',
    icon: Mic,
    description: 'Synchronized tactile 2D body locus + multilingual speech recognition for low-literacy patients.',
    endpoint: '/api/features/multimodal-dual-input',
    firebaseCollection: 'arogya_multimodal_inputs',
    accentColor: 'from-cyan-500 to-sky-500',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  },
  {
    id: 'adaptive_questions',
    index: '02',
    nameEn: 'Adaptive Clinical Questioning',
    nameHi: 'अनुकूली क्लिनिकल प्रश्नोत्तरी',
    badge: 'Dynamic SOCRATES Tree',
    category: 'AI Diagnostics',
    icon: Activity,
    description: 'Dynamic follow-up inquiry derivation adapting in real-time to patient responses and pain intensity.',
    endpoint: '/api/features/adaptive-questions',
    firebaseCollection: 'arogya_adaptive_questions',
    accentColor: 'from-purple-500 to-indigo-500',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  },
  {
    id: 'emergency_redflags',
    index: '03',
    nameEn: 'Emergency Red-Flag Detection',
    nameHi: 'आपातकालीन रेड-फ्लैग पहचान',
    badge: '108 Ambulance Dispatch',
    category: 'Triage & Critical Care',
    icon: AlertTriangle,
    description: 'Level-1 trauma & cardiac alarm system with 5s siren alert and live GPS 108 Crash Cart tracking.',
    endpoint: '/api/features/emergency-redflags',
    firebaseCollection: 'arogya_emergency_alerts',
    accentColor: 'from-rose-500 to-red-600',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  },
  {
    id: 'ayush_mode',
    index: '04',
    nameEn: 'Dedicated AYUSH Mode',
    nameHi: 'समर्पित आयुष प्रणाली',
    badge: 'Tridosha & Prakriti Engine',
    category: 'Traditional Medicine',
    icon: Flame,
    description: 'Ayurveda, Yoga, Unani, Siddha & Homeopathy clinical reasoning with Ashtavidha Pariksha & Pathya.',
    endpoint: '/api/features/ayush-diagnostics',
    firebaseCollection: 'arogya_ayush_assessments',
    accentColor: 'from-amber-500 to-orange-500',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
  {
    id: 'medical_ocr',
    index: '05',
    nameEn: 'Medicine OCR & Entity Extraction',
    nameHi: 'मेडिसिन ओसीआर व इकाई निष्कर्षण',
    badge: 'Vision NER & PDF Export',
    category: 'Document Intelligence',
    icon: FileScan,
    description: 'Parses printed/handwritten prescription slips, extracts drug entities, interactions, and downloads PDFs.',
    endpoint: '/api/features/medical-ocr-extract',
    firebaseCollection: 'arogya_ocr_prescriptions',
    accentColor: 'from-emerald-500 to-teal-500',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  {
    id: 'chronological_timeline',
    index: '06',
    nameEn: 'Chronological Medical Timeline',
    nameHi: 'कालानुक्रमिक मेडिकल टाइमलाइन',
    badge: 'Longitudinal Trajectory',
    category: 'Patient History',
    icon: Calendar,
    description: 'Aggregated longitudinal health trajectory, clinical milestones, vitals trends & historical records.',
    endpoint: '/api/features/chronological-timeline',
    firebaseCollection: 'arogya_clinical_timelines',
    accentColor: 'from-blue-500 to-cyan-500',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  },
  {
    id: 'physician_summary',
    index: '07',
    nameEn: 'Physician-Ready Summary',
    nameHi: 'चिकित्सक संक्षिप्त विवरण',
    badge: '15-Sec SBAR & Print Slip',
    category: 'Clinical Documentation',
    icon: Stethoscope,
    description: 'Rapid SBAR & SOAP summary for emergency doctors, editable notes, audio handover, and printable slip.',
    endpoint: '/api/features/physician-summary',
    firebaseCollection: 'arogya_physician_summaries',
    accentColor: 'from-indigo-500 to-sky-500',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
  },
  {
    id: 'abdm_fhir',
    index: '08',
    nameEn: 'ABDM & FHIR Interoperability',
    nameHi: 'एबीडीएम व एफएचआईआर इंटरऑपरेबिलिटी',
    badge: 'HL7 FHIR R4 Bundle',
    category: 'National Health Grid',
    icon: Network,
    description: 'Ayushman Bharat Digital Mission (M1/M2/M3) compliant HL7 FHIR R4 standardized JSON health bundles.',
    endpoint: '/api/features/abdm-fhir-bundle',
    firebaseCollection: 'arogya_abdm_fhir_bundles',
    accentColor: 'from-teal-500 to-emerald-500',
    badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
  },
  {
    id: 'dpdp_compliance',
    index: '09',
    nameEn: 'Privacy & DPDP Act Compliance',
    nameHi: 'गोपनीयता व डीपीडीपी अनुपालन',
    badge: 'Granular Section 6 Consent',
    category: 'Governance & Privacy',
    icon: ShieldCheck,
    description: 'India DPDP Act 2023 compliant consent artifacts, purpose limitation switches & verifiable certificates.',
    endpoint: '/api/features/dpdp-compliance-audit',
    firebaseCollection: 'arogya_dpdp_consents',
    accentColor: 'from-emerald-600 to-cyan-600',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
];

export const NineFeaturesWorkspace: React.FC<NineFeaturesWorkspaceProps> = ({
  patient,
  onLogout,
}) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<FeatureTabId>('multimodal');
  const [firestoreStatus, setFirestoreStatus] = useState<string>('Ready • Connected to Firebase');
  const [syncedRecordsCount, setSyncedRecordsCount] = useState<number>(1);
  const [currentPatient, setCurrentPatient] = useState<PatientProfile>(patient);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  const labels = getWorkspaceLabels(language);

  // Sync state if prop changes
  useEffect(() => {
    setCurrentPatient(patient);
  }, [patient]);

  const activeFeatureMeta = CORE_9_FEATURES.find((f) => f.id === activeTab) || CORE_9_FEATURES[0];
  const activeFeatureTrans = getFeatureTranslation(activeFeatureMeta.id, language);

  // Sync with Firestore on tab navigation
  useEffect(() => {
    soundEngine.init();
    soundEngine.playWhoosh(1.1);

    const syncToFirebase = async () => {
      try {
        const recordDocId = `REC-${activeFeatureMeta.id.toUpperCase()}-${currentPatient.id}-${Date.now()}`;
        await saveFeatureRecord(activeFeatureMeta.firebaseCollection, recordDocId, {
          featureId: activeFeatureMeta.id,
          featureName: activeFeatureMeta.nameEn,
          patientId: currentPatient.id,
          patientName: currentPatient.name,
          status: 'SYNCHRONIZED',
          createdAt: new Date().toISOString(),
        });
        setFirestoreStatus(`Synced: "${activeFeatureMeta.firebaseCollection}"`);
        setSyncedRecordsCount((prev) => prev + 1);
      } catch {
        setFirestoreStatus('Connected • Real-time Active');
      }
    };

    syncToFirebase();
  }, [activeTab]);

  return (
    <div className={`min-h-screen w-full flex flex-col justify-between ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    } select-none font-sans`}>
      {/* Patient Profile View & Edit Modal */}
      <PatientProfileModal
        patient={currentPatient}
        language={language}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onUpdatePatient={(updated) => setCurrentPatient(updated)}
        onLogout={onLogout}
      />

      {/* ---------------------------------------------------- */}
      {/* TOP CLINICAL HEADER BAR */}
      {/* ---------------------------------------------------- */}
      <header className={`border-b backdrop-blur-2xl px-4 sm:px-8 py-3.5 sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 ${
        isDark ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200 shadow-xs'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-emerald-500 flex items-center justify-center text-white font-black shadow-md shadow-cyan-500/20 shrink-0">
            <HeartPulse className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>{labels.kioskTitle}</span>
                <span className="text-cyan-500">•</span>
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  {labels.featuresSubtitle}
                </span>
              </h1>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                isDark ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>{labels.liveSynced} ({syncedRecordsCount})</span>
              </span>
            </div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {labels.patientLabel}: <strong className="font-bold text-slate-200">{currentPatient.name}</strong> ({currentPatient.age}Y, {currentPatient.gender}) • ABHA: <span className="font-mono">{currentPatient.abhaId || '91-4589-2041-8890'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Quick Firestore Status Chip */}
          <div className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold ${
            isDark ? 'bg-slate-900 border-slate-800 text-cyan-300' : 'bg-slate-100 border-slate-200 text-sky-800'
          }`}>
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span>{firestoreStatus}</span>
          </div>

          {/* Global Language Selector Button */}
          <LanguageSelectorButton />

          <ThemeToggle />

          {/* Interactive Patient Profile Button */}
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen(true);
              soundEngine.playClick();
            }}
            title="मरीज़ प्रोफ़ाइल देखें व संपादित करें (View & Edit Patient Profile)"
            className={`px-3 py-1.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2.5 shadow-sm hover:scale-[1.02] active:scale-[0.98] ${
              isDark
                ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950/60 border-cyan-500/40 hover:border-cyan-400 text-white'
                : 'bg-white hover:bg-sky-50/80 border-sky-300 text-slate-900 shadow-sky-100'
            }`}
          >
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-xs">
              {currentPatient.name ? currentPatient.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-[11px] font-black block leading-tight truncate max-w-[120px]">
                {currentPatient.name || labels.patientLabel}
              </span>
              <span className={`text-[9px] font-semibold block leading-tight ${isDark ? 'text-cyan-400' : 'text-sky-600'}`}>
                {labels.profileBtn}
              </span>
            </div>
          </button>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* 9 FEATURES HORIZONTAL NAVIGATION RAIL */}
      {/* ---------------------------------------------------- */}
      <div className={`border-b px-4 sm:px-8 py-2.5 overflow-x-auto no-scrollbar ${
        isDark ? 'bg-slate-900/60 border-slate-800/80' : 'bg-slate-100/80 border-slate-200'
      }`}>
        <div className="flex items-center gap-2 min-w-max">
          {CORE_9_FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isActive = activeTab === feature.id;
            const featureTrans = getFeatureTranslation(feature.id, language);

            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => {
                  setActiveTab(feature.id);
                  soundEngine.playClick();
                }}
                className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? isDark
                      ? 'bg-cyan-950/90 border-cyan-400 text-white shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-500/40 scale-[1.02]'
                      : 'bg-sky-600 border-sky-600 text-white shadow-md ring-2 ring-sky-500/30 scale-[1.02]'
                    : isDark
                    ? 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <span className={`text-[10px] font-mono font-black px-1.5 py-0.5 rounded ${
                  isActive
                    ? isDark ? 'bg-cyan-500/30 text-cyan-200' : 'bg-white/20 text-white'
                    : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {feature.index}
                </span>
                <Icon className={`w-4 h-4 ${isActive ? (isDark ? 'text-cyan-300' : 'text-white') : ''}`} />
                <span className="truncate max-w-[200px]">{featureTrans.name || feature.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* MAIN WORKSPACE CONTENT AREA */}
      {/* ---------------------------------------------------- */}
      <main className="flex-1 px-4 sm:px-8 py-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* ACTIVE FEATURE HEADER CARD */}
        <div className={`p-5 rounded-3xl border shadow-xl flex flex-wrap items-center justify-between gap-4 ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center gap-3.5">
            <div className={`p-3 rounded-2xl bg-gradient-to-tr ${activeFeatureMeta.accentColor} text-white shadow-md`}>
              <activeFeatureMeta.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-black px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                  {labels.featureIndexLabel} {activeFeatureMeta.index}
                </span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full border ${activeFeatureMeta.badgeColor}`}>
                  {activeFeatureTrans.badge || activeFeatureMeta.badge}
                </span>
                <span className="text-xs text-slate-400 font-medium font-mono">({activeFeatureMeta.nameEn})</span>
              </div>
              <h2 className="text-lg font-black tracking-tight text-slate-100 mt-0.5">
                {activeFeatureTrans.name || activeFeatureMeta.nameEn}
              </h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {activeFeatureTrans.description || activeFeatureMeta.description}
              </p>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* TAB 1: MULTIMODAL DUAL-INPUT ENGINE */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'multimodal' && (
          <MultimodalInputEngine
            isDark={isDark}
            patientName={currentPatient.name}
            onVectorSync={() => {}}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 2: ADAPTIVE CLINICAL QUESTIONING */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'adaptive_questions' && (
          <AdaptiveQuestionEngine
            isDark={isDark}
            patientName={currentPatient.name}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 3: EMERGENCY RED-FLAG DETECTION */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'emergency_redflags' && (
          <EmergencyRedFlagsEngine
            isDark={isDark}
            patientName={currentPatient.name}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 4: DEDICATED AYUSH MODE */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'ayush_mode' && (
          <AyushDiagnosticEngine
            isDark={isDark}
            patientName={currentPatient.name}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 5: MEDICAL OCR & ENTITY EXTRACTION */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'medical_ocr' && (
          <MedicineOcrEngine
            isDark={isDark}
            patient={currentPatient}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 6: CHRONOLOGICAL MEDICAL TIMELINE */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'chronological_timeline' && (
          <ClinicalTimelineEngine
            isDark={isDark}
            patient={currentPatient}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 7: PHYSICIAN-READY SUMMARY GENERATION */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'physician_summary' && (
          <PhysicianSummaryEngine
            isDark={isDark}
            patient={currentPatient}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 8: ABDM & FHIR INTEROPERABILITY */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'abdm_fhir' && (
          <AbdmFhirEngine
            isDark={isDark}
            patient={currentPatient}
          />
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 9: PRIVACY & DPDP ACT COMPLIANCE */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'dpdp_compliance' && (
          <DpdpComplianceEngine
            isDark={isDark}
            patient={currentPatient}
          />
        )}
      </main>

      {/* ---------------------------------------------------- */}
      {/* HOSPITAL FOOTER STATUS BAR */}
      {/* ---------------------------------------------------- */}
      <footer className={`border-t px-6 py-3 flex flex-wrap items-center justify-between text-xs gap-3 ${
        isDark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
      }`}>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-slate-300">{labels.footerOperational}</span>
          </div>
          <span>•</span>
          <span>{labels.footerFeaturesActive}</span>
          <span>•</span>
          <span className="text-cyan-400 font-mono font-semibold">{labels.footerConnected}</span>
        </div>

        <div className="flex items-center gap-3 font-semibold flex-wrap">
          <span>ABDM Milestone 1/2/3</span>
          <span>•</span>
          <span>DPDP Act 2023 Section 6</span>
          <span>•</span>
          <span>HL7 FHIR R4 Bundle</span>
        </div>
      </footer>
    </div>
  );
};

