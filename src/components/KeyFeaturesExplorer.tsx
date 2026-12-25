import React, { useState } from 'react';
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
  Sparkles,
  ChevronRight,
  Play,
  CheckCircle2,
  X,
  Volume2,
  RefreshCw,
  Zap,
  Radio,
  FileCode,
  Lock,
  ArrowUpRight,
  Database,
  Server,
  Layers,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { soundEngine } from '../audio/soundEngine';
import { saveDpdpConsentToFirestore, saveOcrDocumentToFirestore, db } from '../lib/firebase';

export interface KeyFeatureItem {
  id: number;
  title: string;
  subtitle: string;
  hindiTitle: string;
  icon: React.ElementType;
  badge: string;
  category: string;
  description: string;
  backendEndpoint: string;
  color: {
    darkBorder: string;
    darkGlow: string;
    lightBorder: string;
    lightBg: string;
    badgeBg: string;
    iconColor: string;
  };
}

export const NINE_KEY_FEATURES: KeyFeatureItem[] = [
  {
    id: 1,
    title: 'Multimodal Dual-Input Engine',
    hindiTitle: 'मल्टीमॉडल डुअल-इनपुट इंजन',
    subtitle: '12 Indian Regional Languages + Touch Input',
    icon: Mic,
    badge: 'Dual-Input AI',
    category: 'Core Interaction',
    description: 'Combines real-time regional voice recognition (Hindi, Bhojpuri, Maithili, Magahi, Bengali, Tamil, etc.) with tactile clinical touchscreen selectors for effortless rural & urban patient intake.',
    backendEndpoint: '/api/clinical/voice-transcribe',
    color: {
      darkBorder: 'border-cyan-500/50 hover:border-cyan-400',
      darkGlow: 'from-cyan-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-sky-300 hover:border-sky-500',
      lightBg: 'from-sky-50/80 via-white to-sky-50/40',
      badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      iconColor: 'text-cyan-400',
    },
  },
  {
    id: 2,
    title: 'Adaptive Clinical Questioning',
    hindiTitle: 'अनुकूली नैदानिक प्रश्नोत्तरी',
    subtitle: 'Dynamic SOCRATES & OPQRST Algorithms',
    icon: Activity,
    badge: 'SOCRATES AI',
    category: 'Diagnostic Intake',
    description: 'Dynamically adapts follow-up questions in real-time based on reported symptoms, severity, site, radiation, and onset, avoiding generic static forms.',
    backendEndpoint: '/api/clinical/adaptive-question',
    color: {
      darkBorder: 'border-teal-500/50 hover:border-teal-400',
      darkGlow: 'from-teal-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-teal-300 hover:border-teal-500',
      lightBg: 'from-teal-50/80 via-white to-teal-50/40',
      badgeBg: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
      iconColor: 'text-teal-400',
    },
  },
  {
    id: 3,
    title: 'Emergency Red-Flag Detection',
    hindiTitle: 'आपातकालीन रेड-फ्लैग पहचान',
    subtitle: 'Instant Clinical Triage & SOS Audio Siren',
    icon: AlertTriangle,
    badge: 'Critical Triage',
    category: 'Patient Safety',
    description: 'Instantly identifies life-threatening signs (acute angina, SpO2 < 90%, dyspnea, syncope, acute abdomen) and activates priority OPD fast-track bypass.',
    backendEndpoint: '/api/clinical/analyze-red-flags',
    color: {
      darkBorder: 'border-rose-500/60 hover:border-rose-400',
      darkGlow: 'from-rose-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-rose-300 hover:border-rose-500',
      lightBg: 'from-rose-50/80 via-white to-rose-50/40',
      badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      iconColor: 'text-rose-400',
    },
  },
  {
    id: 4,
    title: 'Dedicated AYUSH Mode',
    hindiTitle: 'समर्पित आयुष मोड',
    subtitle: 'Prakriti, Agni & Classical Ayurvedic Assessment',
    icon: Flame,
    badge: 'AYUSH Ministry',
    category: 'Holistic Medicine',
    description: 'Comprehensive Ashtavidha Pariksha, Prakriti & Vikriti balance, Dhatu status, and authentic classical formulations alongside modern allopathic triage.',
    backendEndpoint: '/api/clinical/ayush-assessment',
    color: {
      darkBorder: 'border-amber-500/50 hover:border-amber-400',
      darkGlow: 'from-amber-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-amber-300 hover:border-amber-500',
      lightBg: 'from-amber-50/80 via-white to-amber-50/40',
      badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      iconColor: 'text-amber-400',
    },
  },
  {
    id: 5,
    title: 'Medical OCR & Entity Extraction',
    hindiTitle: 'मेडिकल ओसीआर एवं डेटा निष्कर्षण',
    subtitle: 'Prescriptions, Lab Panels & Scan NER',
    icon: FileScan,
    badge: 'Vision AI OCR',
    category: 'Record Digitization',
    description: 'Scans handwritten doctor prescriptions, pathology reports, and discharge slips with high-precision named entity recognition for drugs, dosages, and abnormal flags.',
    backendEndpoint: '/api/clinical/ocr-extract',
    color: {
      darkBorder: 'border-emerald-500/50 hover:border-emerald-400',
      darkGlow: 'from-emerald-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-emerald-300 hover:border-emerald-500',
      lightBg: 'from-emerald-50/80 via-white to-emerald-50/40',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      iconColor: 'text-emerald-400',
    },
  },
  {
    id: 6,
    title: 'Chronological Medical Timeline',
    hindiTitle: 'कालानुक्रमिक मेडिकल टाइमलाइन',
    subtitle: 'Longitudinal Multi-Visit Trajectory',
    icon: Calendar,
    badge: 'Longitudinal View',
    category: 'Patient History',
    description: 'Synthesizes past visits, surgical procedures, medication changes, and lab milestone trends into a clean, unified chronological health trajectory.',
    backendEndpoint: '/api/clinical/timeline/PAT-10291',
    color: {
      darkBorder: 'border-indigo-500/50 hover:border-indigo-400',
      darkGlow: 'from-indigo-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-indigo-300 hover:border-indigo-500',
      lightBg: 'from-indigo-50/80 via-white to-indigo-50/40',
      badgeBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      iconColor: 'text-indigo-400',
    },
  },
  {
    id: 7,
    title: 'Physician-Ready Summary Generation',
    hindiTitle: 'चिकित्सक-सम्मत सारांश निर्माण',
    subtitle: '15-Second SBAR EMR Draft with Audio Playback',
    icon: Stethoscope,
    badge: '15-Sec SBAR',
    category: 'Clinical EMR',
    description: 'Compresses long consultations into a structured 15-second SBAR note with differential diagnoses, ICD-10 suggestions, and bilingual voice playback for doctors.',
    backendEndpoint: '/api/clinical/generate-physician-summary',
    color: {
      darkBorder: 'border-purple-500/50 hover:border-purple-400',
      darkGlow: 'from-purple-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-purple-300 hover:border-purple-500',
      lightBg: 'from-purple-50/80 via-white to-purple-50/40',
      badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      iconColor: 'text-purple-400',
    },
  },
  {
    id: 8,
    title: 'ABDM & FHIR Interoperability',
    hindiTitle: 'एबीडीएम एवं एफएचआईआर इंटरऑपरेबिलिटी',
    subtitle: 'HL7 FHIR R4 Bundle & National Health Stack',
    icon: Network,
    badge: 'HL7 FHIR R4',
    category: 'National Standards',
    description: 'Seamless integration with Ayushman Bharat Digital Mission (ABDM), ABHA ID verification, and standard FHIR R4 JSON document bundle export.',
    backendEndpoint: '/api/abdm/fhir-bundle',
    color: {
      darkBorder: 'border-blue-500/50 hover:border-blue-400',
      darkGlow: 'from-blue-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-blue-300 hover:border-blue-500',
      lightBg: 'from-blue-50/80 via-white to-blue-50/40',
      badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      iconColor: 'text-blue-400',
    },
  },
  {
    id: 9,
    title: 'Privacy & DPDP Compliance',
    hindiTitle: 'गोपनीयता एवं डीपीडीपी अनुपालन',
    subtitle: 'DPDP Act 2023 Certified & Cryptographic Consent',
    icon: ShieldCheck,
    badge: 'DPDP 2023',
    category: 'Data Security',
    description: 'Strict adherence to India’s Digital Personal Data Protection Act 2023 with cryptographic consent timestamps, granular patient control, and encrypted storage.',
    backendEndpoint: '/api/privacy/consent-record',
    color: {
      darkBorder: 'border-emerald-500/50 hover:border-emerald-400',
      darkGlow: 'from-emerald-950/40 via-slate-900 to-slate-950',
      lightBorder: 'border-emerald-300 hover:border-emerald-500',
      lightBg: 'from-emerald-50/80 via-white to-emerald-50/40',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      iconColor: 'text-emerald-400',
    },
  },
];

interface KeyFeaturesExplorerProps {
  onSelectFeatureAction?: (featureId: number) => void;
}

export const KeyFeaturesExplorer: React.FC<KeyFeaturesExplorerProps> = ({
  onSelectFeatureAction,
}) => {
  const { isDark } = useTheme();
  const [selectedFeature, setSelectedFeature] = useState<KeyFeatureItem | null>(null);
  const [liveTestLoading, setLiveTestLoading] = useState<boolean>(false);
  const [liveTestResult, setLiveTestResult] = useState<any>(null);
  const [activeTabFilter, setActiveTabFilter] = useState<string>('all');

  // Trigger live backend & Firebase test for selected feature
  const handleRunLiveTest = async (feature: KeyFeatureItem) => {
    setLiveTestLoading(true);
    setLiveTestResult(null);
    soundEngine.init();
    soundEngine.playWhoosh(1.3);

    try {
      let response: Response;
      let payload: any = {};

      switch (feature.id) {
        case 1: // Multimodal Dual-Input
          response = await fetch('/api/clinical/voice-transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              rawText: 'पिछले 3 दिनों से सीने में तेज भारीपन और सांस लेने में तकलीफ हो रही है।',
              language: 'hi',
            }),
          });
          break;

        case 2: // Adaptive Questioning
          response = await fetch('/api/clinical/adaptive-question', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              complaint: 'Retrosternal Chest Heaviness on Exertion',
              socratesState: { site: 'Retrosternal', onset: '3 weeks gradual', character: 'Constricting' },
              language: 'hi',
            }),
          });
          break;

        case 3: // Red-Flag Detection
          response = await fetch('/api/clinical/analyze-red-flags', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              symptoms: ['Severe chest pain', 'Dyspnea on exertion', 'Pre-syncope'],
              vitals: { bp: '142/90', spo2: 91, hr: 104 },
            }),
          });
          break;

        case 4: // Dedicated AYUSH Mode
          response = await fetch('/api/clinical/ayush-assessment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              symptoms: 'Chest heaviness with hyperacidity, vishamagni, and stress',
              prakritiQuery: 'Vata-Pitta evaluation',
            }),
          });
          break;

        case 5: // Medical OCR & Extraction
          response = await fetch('/api/clinical/ocr-extract', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              textSnippet: 'Rx: Tab. Telmisartan 40mg OD, Tab. Atorvastatin 20mg HS. HbA1c: 7.8%, Creatinine: 1.05 mg/dL. Diagnosis: HTN Grade-II.',
            }),
          });
          // Also save sample document to Firestore
          await saveOcrDocumentToFirestore({
            id: `DOC-${Date.now()}`,
            patientId: 'PAT-10291',
            title: 'Live OPD Prescription Scan',
            type: 'prescription',
            ocrText: 'Tab. Telmisartan 40mg OD, Tab. Atorvastatin 20mg HS',
            createdAt: new Date().toISOString(),
          });
          break;

        case 6: // Chronological Medical Timeline
          response = await fetch('/api/clinical/timeline/PAT-10291');
          break;

        case 7: // Physician-Ready Summary
          response = await fetch('/api/clinical/generate-physician-summary', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              patient: { name: 'Ram Kumar', age: 52, gender: 'Male', abhaAddress: 'ram.kumar@abdm' },
              chiefComplaints: [{ complaint: 'Retrosternal heaviness', duration: '3 weeks', severity: 'Severe' }],
              socrates: { site: 'Retrosternal', radiation: 'Left Shoulder & Arm' },
            }),
          });
          break;

        case 8: // ABDM & FHIR Interoperability
          response = await fetch('/api/abdm/fhir-bundle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              patient: { id: 'PAT-10291', name: 'Ram Kumar', abhaId: '91-7829-4512-8903', mobile: '9876543210' },
            }),
          });
          break;

        case 9: // Privacy & DPDP Compliance
          response = await fetch('/api/privacy/consent-record', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              patientId: 'PAT-10291',
              purpose: 'AI Clinical Triage, Multimodal Audio Intake & ABDM Sync',
              consentGranted: true,
            }),
          });
          // Save to Firestore consent collection
          await saveDpdpConsentToFirestore({
            patientId: 'PAT-10291',
            patientName: 'Ram Kumar',
            purpose: 'AI Clinical Triage, Multimodal Audio Intake & ABDM Sync',
            consentGranted: true,
            timestamp: new Date().toISOString(),
          });
          break;

        default:
          response = await fetch('/api/health');
      }

      const data = await response.json();
      setLiveTestResult(data);
      soundEngine.playSuccess();
    } catch (err: any) {
      console.error('Feature test error:', err);
      setLiveTestResult({
        error: true,
        message: err.message || 'Live test connection error',
      });
    } finally {
      setLiveTestLoading(false);
    }
  };

  return (
    <section className="w-full mt-10">
      {/* Header & Architecture Badges */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
              isDark ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30' : 'bg-sky-100 text-sky-900 border border-sky-300'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Platform Core Pillars (9 Key Features)</span>
            </span>

            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
              isDark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800'
            }`}>
              <Database className="w-3 h-3" />
              <span>Backend & Firebase Live</span>
            </span>
          </div>

          <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Arogya AI Clinical Architecture
          </h3>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            9 integrated clinical modules engineered for high-throughput Indian OPDs & rural Ayushman Bharat kiosks.
          </p>
        </div>

        {/* Live System Status Badges */}
        <div className="flex items-center gap-2">
          <div className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-2 ${
            isDark ? 'bg-slate-900/90 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-xs'
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Full-Stack REST APIs</span>
          </div>

          <div className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-2 ${
            isDark ? 'bg-slate-900/90 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-xs'
          }`}>
            <Server className="w-3.5 h-3.5 text-cyan-400" />
            <span>Firestore Synced</span>
          </div>
        </div>
      </div>

      {/* 9 Key Features 3D Bento-Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {NINE_KEY_FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              onClick={() => {
                setSelectedFeature(feature);
                handleRunLiveTest(feature);
              }}
              className={`group relative rounded-3xl border p-5 transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-xl ${
                isDark
                  ? `bg-gradient-to-br ${feature.color.darkGlow} ${feature.color.darkBorder} text-white shadow-lg shadow-black/40 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl`
                  : `bg-gradient-to-br ${feature.color.lightBg} ${feature.color.lightBorder} text-slate-900 shadow-md shadow-slate-200/60 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl`
              }`}
              style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Subtle 3D Top Glow Highlight */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />

              {/* Number Badge & Feature Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-110 ${
                    isDark ? 'bg-slate-800/90 border border-slate-700/80 text-white' : 'bg-white border border-slate-200 text-slate-900'
                  }`}>
                    <Icon className={`w-5 h-5 ${feature.color.iconColor}`} />
                  </div>
                  <div>
                    <span className={`text-[10px] font-mono font-black uppercase tracking-wider block ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Feature 0{feature.id} • {feature.category}
                    </span>
                    <span className={`text-[11px] font-semibold ${isDark ? 'text-cyan-300' : 'text-sky-700'}`}>
                      {feature.hindiTitle}
                    </span>
                  </div>
                </div>

                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${
                  feature.color.badgeBg
                }`}>
                  {feature.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h4 className={`text-base font-extrabold tracking-tight group-hover:text-cyan-300 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {feature.title}
              </h4>
              <p className={`text-xs font-medium mt-1 leading-relaxed line-clamp-2 ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {feature.description}
              </p>

              {/* Footer interactive prompt */}
              <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-bold ${
                isDark ? 'border-slate-800/80 text-slate-400' : 'border-slate-200 text-slate-500'
              }`}>
                <div className="flex items-center gap-1.5 group-hover:text-cyan-400 transition-colors">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Live Test & Details</span>
                </div>
                <div className="flex items-center gap-1 text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span className="text-[11px]">Inspect</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Deep-Dive & Live Execution Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-6 ${
            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            {/* Modal Header */}
            <div className={`flex items-start justify-between gap-4 border-b pb-4 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                  isDark ? 'bg-slate-800 border border-slate-700 text-white' : 'bg-sky-50 border border-sky-200 text-sky-900'
                }`}>
                  {React.createElement(selectedFeature.icon, { className: `w-6 h-6 ${selectedFeature.color.iconColor}` })}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Feature 0{selectedFeature.id} • {selectedFeature.category}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${selectedFeature.color.badgeBg} border`}>
                      {selectedFeature.badge}
                    </span>
                  </div>
                  <h3 className={`text-xl font-extrabold tracking-tight mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {selectedFeature.title}
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-cyan-300' : 'text-sky-700'} font-semibold`}>
                    {selectedFeature.hindiTitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isDark ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Technical Architecture */}
            <div className="space-y-3">
              <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Functional & Clinical Architecture
              </h4>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {selectedFeature.description}
              </p>

              {/* Endpoint & Integration Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <div className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                  isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <span className="font-medium">Backend REST Endpoint:</span>
                  <code className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                    isDark ? 'bg-slate-900 text-cyan-300' : 'bg-white text-sky-800 border'
                  }`}>
                    {selectedFeature.backendEndpoint}
                  </code>
                </div>

                <div className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                  isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <span className="font-medium">Cloud Database:</span>
                  <span className="font-bold font-mono text-emerald-500 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Firestore Active
                  </span>
                </div>
              </div>
            </div>

            {/* Live Test Execution Output */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  isDark ? 'text-emerald-400' : 'text-emerald-700'
                }`}>
                  <Zap className="w-3.5 h-3.5" />
                  <span>Real-Time Backend API & Firestore Response</span>
                </h4>

                <button
                  type="button"
                  onClick={() => handleRunLiveTest(selectedFeature)}
                  disabled={liveTestLoading}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isDark
                      ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-sky-800 border border-slate-300'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${liveTestLoading ? 'animate-spin' : ''}`} />
                  <span>Re-Execute Test</span>
                </button>
              </div>

              {liveTestLoading ? (
                <div className={`p-8 rounded-2xl border flex flex-col items-center justify-center gap-3 ${
                  isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}>
                  <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
                  <span className="text-xs font-semibold">Executing Live Clinical AI Request...</span>
                </div>
              ) : liveTestResult ? (
                <div className={`p-4 rounded-2xl border font-mono text-xs overflow-x-auto max-h-60 ${
                  isDark ? 'bg-slate-950/90 border-slate-800 text-emerald-300' : 'bg-slate-900 text-emerald-400'
                }`}>
                  <pre className="whitespace-pre-wrap leading-relaxed">
                    {JSON.stringify(liveTestResult, null, 2)}
                  </pre>
                </div>
              ) : null}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
