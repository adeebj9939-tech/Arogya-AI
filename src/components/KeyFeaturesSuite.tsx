import React, { useState } from 'react';
import {
  Mic,
  Activity,
  AlertTriangle,
  Flame,
  FileText,
  Clock,
  FileSpreadsheet,
  Network,
  ShieldCheck,
  Sparkles,
  Play,
  CheckCircle2,
  X,
  ExternalLink,
  ChevronRight,
  Database,
  Lock,
  Layers,
  ArrowRight,
  RefreshCw,
  Copy,
  Check,
  Stethoscope,
  HeartPulse,
  Leaf,
  ScanLine,
  GitCommit,
  Radio,
  FileCode2,
  Eye,
  Sliders,
  Send,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { saveFeatureRecord } from '../lib/firebase';

interface KeyFeaturesSuiteProps {
  isDark: boolean;
  onLaunchKioskWithFeature?: (featureId: string) => void;
}

export type FeatureKey =
  | 'multimodal'
  | 'adaptive_questions'
  | 'emergency_redflags'
  | 'ayush_mode'
  | 'medical_ocr'
  | 'chronological_timeline'
  | 'physician_summary'
  | 'abdm_fhir'
  | 'dpdp_privacy';

interface FeatureDef {
  id: FeatureKey;
  number: string;
  titleEn: string;
  titleHi: string;
  shortDescEn: string;
  shortDescHi: string;
  category: string;
  icon: any;
  colorGradient: string;
  borderGlow: string;
  badge: string;
  endpoint: string;
  firebaseCollection: string;
}

export const KEY_FEATURES: FeatureDef[] = [
  {
    id: 'multimodal',
    number: '01',
    titleEn: 'Multimodal Dual-Input Engine',
    titleHi: 'मल्टीमॉडल डुअल-इनपुट इंजन',
    shortDescEn: 'Synchronized voice STT in 12+ dialects with interactive anatomical touch body map.',
    shortDescHi: '12+ भाषाओं में वॉयस इनपुट और शरीर के अंगों पर टच मैपिंग का सटीक तालमेल।',
    category: 'Intake & Interaction',
    icon: Mic,
    colorGradient: 'from-cyan-500/20 to-blue-600/20',
    borderGlow: 'hover:border-cyan-500/80 hover:shadow-cyan-500/20',
    badge: 'Voice + Tactile Fusion',
    endpoint: '/api/features/multimodal-dual-input',
    firebaseCollection: 'multimodal_inputs',
  },
  {
    id: 'adaptive_questions',
    number: '02',
    titleEn: 'Adaptive Clinical Questioning',
    titleHi: 'अनुकूली क्लिनिकल पूछताछ',
    shortDescEn: 'SOCRATES protocol dynamic follow-ups with Gemini AI context reasoning.',
    shortDescHi: 'मरीज के लक्षणों के अनुसार AI द्वारा वास्तविक समय में सटीक अनुवर्ती प्रश्न।',
    category: 'Diagnostic Intelligence',
    icon: Sparkles,
    colorGradient: 'from-purple-500/20 to-indigo-600/20',
    borderGlow: 'hover:border-purple-500/80 hover:shadow-purple-500/20',
    badge: 'SOCRATES AI Rules',
    endpoint: '/api/features/adaptive-questioning',
    firebaseCollection: 'adaptive_questions',
  },
  {
    id: 'emergency_redflags',
    number: '03',
    titleEn: 'Emergency Red-Flag Detection',
    titleHi: 'आपातकालीन रेड-फ्लैग पहचान',
    shortDescEn: 'Real-time cardiac, stroke, and sepsis triage with instant visual HUD alert.',
    shortDescHi: 'हार्ट अटैक, स्ट्रोक व गंभीर स्थिति की तत्काल पहचान और इमरजेंसी अलर्ट।',
    category: 'Triage & Safety',
    icon: AlertTriangle,
    colorGradient: 'from-rose-500/20 to-red-600/20',
    borderGlow: 'hover:border-rose-500/80 hover:shadow-rose-500/20',
    badge: 'Critical Risk Triage',
    endpoint: '/api/features/emergency-redflags',
    firebaseCollection: 'emergency_alerts',
  },
  {
    id: 'ayush_mode',
    number: '04',
    titleEn: 'Dedicated AYUSH Mode',
    titleHi: 'समर्पित आयुष (AYUSH) मोड',
    shortDescEn: 'Ayurveda Tridosha (Vata-Pitta-Kapha) Prakriti assessment & holistic triage.',
    shortDescHi: 'आयुर्वेद, योग व प्राकृतिक चिकित्सा हेतु प्रकृति विश्लेषण और समग्र परामर्श।',
    category: 'Integrative Medicine',
    icon: Leaf,
    colorGradient: 'from-emerald-500/20 to-teal-600/20',
    borderGlow: 'hover:border-emerald-500/80 hover:shadow-emerald-500/20',
    badge: 'Prakriti & Tridosha',
    endpoint: '/api/features/ayush-assessment',
    firebaseCollection: 'ayush_assessments',
  },
  {
    id: 'medical_ocr',
    number: '05',
    titleEn: 'Medical OCR & Entity Extraction',
    titleHi: 'मेडिकल ओसीआर व डेटा निष्कर्षण',
    shortDescEn: 'Prescription & lab report scanner with medicines, dosage, and ICD-10 extraction.',
    shortDescHi: 'पर्चे व लैब रिपोर्ट से दवाओं, खुराक और जांच रिपोर्ट का स्वचालित विश्लेषण।',
    category: 'Document Vision',
    icon: ScanLine,
    colorGradient: 'from-amber-500/20 to-orange-600/20',
    borderGlow: 'hover:border-amber-500/80 hover:shadow-amber-500/20',
    badge: 'Rx & Lab Vision',
    endpoint: '/api/features/medical-ocr-extract',
    firebaseCollection: 'ocr_records',
  },
  {
    id: 'chronological_timeline',
    number: '06',
    titleEn: 'Chronological Medical Timeline',
    titleHi: 'कालानुक्रमिक स्वास्थ्य इतिहास',
    shortDescEn: 'Longitudinal EHR journey with interactive diagnosis and lab milestone mapping.',
    shortDescHi: 'मरीज के पिछले सभी उपचार, जांच और अस्पताल यात्राओं का संपूर्ण टाइमलाइन।',
    category: 'EHR Longitudinal',
    icon: GitCommit,
    colorGradient: 'from-sky-500/20 to-blue-600/20',
    borderGlow: 'hover:border-sky-500/80 hover:shadow-sky-500/20',
    badge: 'Longitudinal EHR',
    endpoint: '/api/features/chronological-timeline',
    firebaseCollection: 'timeline_milestones',
  },
  {
    id: 'physician_summary',
    number: '07',
    titleEn: 'Physician-Ready Summary Generation',
    titleHi: 'चिकित्सक-तैयार नैदानिक सारांश',
    shortDescEn: 'Structured SBAR & SOAP clinical notes ready for doctor review and EMR export.',
    shortDescHi: 'डॉक्टरों हेतु संपूर्ण SOAP नोट (Subjective, Objective, Assessment, Plan)।',
    category: 'Clinical Output',
    icon: FileSpreadsheet,
    colorGradient: 'from-teal-500/20 to-emerald-600/20',
    borderGlow: 'hover:border-teal-500/80 hover:shadow-teal-500/20',
    badge: 'SOAP & SBAR Notes',
    endpoint: '/api/features/physician-summary',
    firebaseCollection: 'physician_summaries',
  },
  {
    id: 'abdm_fhir',
    number: '08',
    titleEn: 'ABDM & FHIR Interoperability',
    titleHi: 'ABDM व FHIR इंटरऑपरेबिलिटी',
    shortDescEn: 'ABHA M1/M2/M3 compliance and HL7 FHIR R4 Bundle JSON generation.',
    shortDescHi: 'आयुष्मान भारत डिजिटल मिशन (ABHA) व अंतर्राष्ट्रीय FHIR R4 मानक।',
    category: 'Govt Standards',
    icon: Network,
    colorGradient: 'from-blue-500/20 to-indigo-600/20',
    borderGlow: 'hover:border-blue-500/80 hover:shadow-blue-500/20',
    badge: 'ABHA M1/M2/M3 & FHIR',
    endpoint: '/api/features/abdm-fhir-bundle',
    firebaseCollection: 'fhir_bundles',
  },
  {
    id: 'dpdp_privacy',
    number: '09',
    titleEn: 'Privacy & DPDP Compliance',
    titleHi: 'गोपनीयता व DPDP अधिनियम 2023',
    shortDescEn: 'Digital Personal Data Protection Act 2023 consent architecture & SHA-256 tokenization.',
    shortDescHi: 'भारतीय डेटा संरक्षण कानून (DPDP 2023) अनुपालन और बायोमेट्रिक सुरक्षा।',
    category: 'Security & Legal',
    icon: ShieldCheck,
    colorGradient: 'from-violet-500/20 to-fuchsia-600/20',
    borderGlow: 'hover:border-violet-500/80 hover:shadow-violet-500/20',
    badge: 'DPDP Act 2023 Law',
    endpoint: '/api/features/dpdp-compliance',
    firebaseCollection: 'dpdp_consents',
  },
];

export const KeyFeaturesSuite: React.FC<KeyFeaturesSuiteProps> = ({ isDark, onLaunchKioskWithFeature }) => {
  const [activeModalFeature, setActiveModalFeature] = useState<FeatureDef | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [simulatorData, setSimulatorData] = useState<any>(null);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);
  const [firebaseStatus, setFirebaseStatus] = useState<string>('');

  // Interactive state for specific modal sandboxes
  const [selectedBodyPart, setSelectedBodyPart] = useState<string>('Chest');
  const [speechTextInput, setSpeechTextInput] = useState<string>('सीने में भारीपन और सीढ़ियां चढ़ने पर सांस फूल रही है');
  const [selectedSymptomPreset, setSelectedSymptomPreset] = useState<string>('chest');
  const [ayushVata, setAyushVata] = useState<number>(3);
  const [ayushPitta, setAyushPitta] = useState<number>(5);
  const [ayushKapha, setAyushKapha] = useState<number>(2);

  // Run feature simulation through real backend and Firebase
  const runFeatureSimulation = async (feature: FeatureDef) => {
    setIsLoading(true);
    setSimulatorData(null);
    setFirebaseStatus('');

    try {
      let requestBody: any = {};

      if (feature.id === 'multimodal') {
        requestBody = {
          speechText: speechTextInput,
          bodyCoordinates: { region: selectedBodyPart, x: 50, y: 35 },
          language: 'hi-IN',
          inputSource: 'Kiosk Dual Touch & Microphone Sensor',
        };
      } else if (feature.id === 'adaptive_questions') {
        requestBody = {
          chiefComplaint: selectedSymptomPreset === 'chest' ? 'Chest Pain' : 'Abdominal Spasm',
          socratesStep: 1,
          language: 'hi',
        };
      } else if (feature.id === 'emergency_redflags') {
        requestBody = {
          symptoms: ['Chest tightness', 'Left arm pain', 'Diaphoresis (Profuse sweating)', 'Dyspnea on exertion'],
          vitals: { bloodPressure: '148/96', heartRate: '88', spO2: '97%' },
          duration: '3 hours',
        };
      } else if (feature.id === 'ayush_mode') {
        requestBody = {
          vataAnswers: ayushVata,
          pittaAnswers: ayushPitta,
          kaphaAnswers: ayushKapha,
          primaryComplaint: 'Agni Impairment (Acidity & Indigestion)',
        };
      } else if (feature.id === 'medical_ocr') {
        requestBody = {
          documentType: 'Cardiology Prescription & Biochemical Report',
          rawText: `Dr. S. K. Roy (MD, AIIMS) - Patient: Rajesh Verma (52M)
Tab. Telmisartan 40mg - OD (Morning)
Tab. Metformin 500mg - BD (After Food)
Tab. Ecosprin 75mg - OD (Post Lunch)
Lab: HbA1c 7.8%, Fasting Blood Sugar 148 mg/dL, BP 144/92 mmHg`,
        };
      } else if (feature.id === 'chronological_timeline') {
        requestBody = {
          patientId: 'PAT-90821',
        };
      } else if (feature.id === 'physician_summary') {
        requestBody = {
          patientName: 'Rajesh Kumar Verma',
          age: 52,
          gender: 'Male',
          chiefComplaints: ['Exertional substernal pressure', 'Radiation to left shoulder'],
        };
      } else if (feature.id === 'abdm_fhir') {
        requestBody = {
          abhaId: '91-4589-2041-8890',
          patientName: 'Rajesh Kumar Verma',
        };
      } else if (feature.id === 'dpdp_privacy') {
        requestBody = {
          patientId: 'PAT-90821',
          consentPurpose: 'Ayushman Bharat Digital Health Kiosk OPD Assessment & Tele-consultation',
        };
      }

      // Call Backend API
      const res = await fetch(feature.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();
      setSimulatorData(data);
      soundEngine.playSuccess();

      // Persist Record to Firebase Firestore
      const recordId = `FEAT-${feature.id.toUpperCase()}-${Date.now()}`;
      const saved = await saveFeatureRecord(feature.firebaseCollection, recordId, {
        featureId: feature.id,
        featureName: feature.titleEn,
        payload: requestBody,
        result: data,
        createdAt: new Date().toISOString(),
      });

      if (saved) {
        setFirebaseStatus(`✅ Synced to Firebase Firestore collection '${feature.firebaseCollection}' (ID: ${recordId})`);
      } else {
        setFirebaseStatus(`⚡ Local simulation active (Firestore configured for collection '${feature.firebaseCollection}')`);
      }
    } catch (err: any) {
      console.error(`Simulation error for ${feature.id}:`, err);
      soundEngine.playAlert();
      setSimulatorData({
        error: 'Simulation executed locally. Check console for details.',
        fallbackActive: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const openFeatureModal = (feature: FeatureDef) => {
    soundEngine.init();
    soundEngine.playClick();
    setActiveModalFeature(feature);
    runFeatureSimulation(feature);
  };

  return (
    <section className="w-full my-12" id="key-features-suite">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 px-4">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full ${
          isDark ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300' : 'bg-sky-50 border-sky-200 text-sky-800 font-bold'
        } border text-xs font-mono tracking-wider uppercase mb-3`}>
          <Layers className="w-4 h-4" />
          <span>9 Core Platform Capabilities • 9 मुख्य विशेषताएं</span>
        </div>
        <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Arogya AI Kiosk Architecture & Key Features
        </h2>
        <p className={`text-sm sm:text-base mt-2.5 font-medium leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Click on any of the 9 key features below to test its <strong>Live 3D Simulator</strong>, <strong>Backend API</strong>, and <strong>Firebase Firestore Synchronization</strong>.
        </p>
      </div>

      {/* 9 Features Interactive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 max-w-7xl mx-auto">
        {KEY_FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              onClick={() => openFeatureModal(feature)}
              className={`group relative rounded-3xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden shadow-lg hover:-translate-y-1.5 hover:shadow-2xl ${
                isDark
                  ? 'bg-slate-900/80 border-slate-800/80 hover:bg-slate-850 text-white'
                  : 'bg-white border-slate-200 hover:border-sky-500/60 text-slate-900 shadow-slate-200/50'
              } ${feature.borderGlow}`}
            >
              {/* Background ambient light */}
              <div className={`absolute -right-12 -top-12 w-36 h-36 rounded-full bg-gradient-to-br ${feature.colorGradient} blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none`} />

              <div>
                {/* Card Top: Number + Category Badge */}
                <div className="flex items-center justify-between gap-2 mb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-black px-2.5 py-1 rounded-lg ${
                      isDark ? 'bg-slate-800 text-cyan-400 border border-slate-700' : 'bg-slate-100 text-sky-800 border border-slate-200 font-bold'
                    }`}>
                      {feature.number}
                    </span>
                    <span className={`text-[10px] uppercase font-mono tracking-wider font-bold ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {feature.category}
                    </span>
                  </div>

                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    isDark ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/30' : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }`}>
                    {feature.badge}
                  </span>
                </div>

                {/* Icon & Title */}
                <div className="flex items-start gap-3.5 mb-3 relative z-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform ${
                    isDark ? 'bg-slate-800/90 text-cyan-400 border border-slate-700' : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`text-base sm:text-lg font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {feature.titleEn}
                    </h3>
                    <p className={`text-xs font-semibold ${isDark ? 'text-cyan-300' : 'text-sky-700'}`}>
                      {feature.titleHi}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed mb-4 relative z-10 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {feature.shortDescEn}
                </p>
              </div>

              {/* Card Footer: Action Button */}
              <div className={`pt-3 border-t flex items-center justify-between text-xs relative z-10 ${
                isDark ? 'border-slate-800 text-slate-400 group-hover:text-cyan-300' : 'border-slate-100 text-slate-500 group-hover:text-sky-700 font-semibold'
              }`}>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[11px]">Live 3D & Backend Ready</span>
                </div>
                <div className="flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform">
                  <span>Test Feature</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature 3D Sandbox & Live Modal */}
      {activeModalFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
          <div className={`w-full max-w-3xl rounded-3xl border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 ${
            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            {/* Modal Top Header */}
            <div className={`p-5 sm:p-6 border-b flex items-start justify-between gap-4 ${
              isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  isDark ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-sky-600 text-white shadow-sky-600/30'
                }`}>
                  {React.createElement(activeModalFeature.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                      isDark ? 'bg-slate-800 text-cyan-400' : 'bg-white text-sky-800 border border-slate-200'
                    }`}>
                      Feature {activeModalFeature.number}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? 'text-emerald-400' : 'text-emerald-700'
                    }`}>
                      • {activeModalFeature.category}
                    </span>
                  </div>
                  <h3 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'} mt-1`}>
                    {activeModalFeature.titleEn}
                  </h3>
                  <p className={`text-xs font-semibold ${isDark ? 'text-cyan-300' : 'text-sky-700'}`}>
                    {activeModalFeature.titleHi}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveModalFeature(null);
                }}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-6 max-h-[72vh] overflow-y-auto">
              {/* Feature Description Card */}
              <div className={`p-4 rounded-2xl border ${
                isDark ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-sky-50/70 border-sky-200 text-slate-700'
              }`}>
                <p className="text-xs sm:text-sm leading-relaxed font-medium">
                  {activeModalFeature.shortDescEn}
                </p>
                <p className={`text-xs mt-1 font-semibold ${isDark ? 'text-cyan-300' : 'text-sky-800'}`}>
                  {activeModalFeature.shortDescHi}
                </p>
              </div>

              {/* Feature-Specific Sandbox Controls */}
              {activeModalFeature.id === 'multimodal' && (
                <div className="space-y-4">
                  <h4 className={`text-xs font-bold uppercase tracking-wider font-mono ${isDark ? 'text-cyan-400' : 'text-sky-800'}`}>
                    1. Select Body Location & Voice Input
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['Head', 'Chest', 'Abdomen', 'Back', 'Arms', 'Legs', 'Throat'].map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setSelectedBodyPart(region)}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          selectedBodyPart === region
                            ? isDark
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 ring-2 ring-cyan-500/30'
                              : 'bg-sky-100 text-sky-900 border-sky-500 ring-2 ring-sky-500/20'
                            : isDark
                            ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        📍 {region}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      Patient Voice Speech Transcript (Voice STT):
                    </label>
                    <input
                      type="text"
                      value={speechTextInput}
                      onChange={(e) => setSpeechTextInput(e.target.value)}
                      className={`w-full p-3 rounded-xl border text-xs focus:outline-none ${
                        isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              )}

              {activeModalFeature.id === 'ayush_mode' && (
                <div className="space-y-4">
                  <h4 className={`text-xs font-bold uppercase tracking-wider font-mono ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>
                    Tridosha Balance Sliders (Prakriti Assessment)
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-sky-400">Vata (Air & Ether / गतिशीलता): {ayushVata}</span>
                        <span>{Math.round((ayushVata / (ayushVata + ayushPitta + ayushKapha)) * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={ayushVata}
                        onChange={(e) => setAyushVata(parseInt(e.target.value))}
                        className="w-full accent-sky-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-amber-400">Pitta (Fire & Water / पाचन व अग्नि): {ayushPitta}</span>
                        <span>{Math.round((ayushPitta / (ayushVata + ayushPitta + ayushKapha)) * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={ayushPitta}
                        onChange={(e) => setAyushPitta(parseInt(e.target.value))}
                        className="w-full accent-amber-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-emerald-400">Kapha (Earth & Water / स्थिरता): {ayushKapha}</span>
                        <span>{Math.round((ayushKapha / (ayushVata + ayushPitta + ayushKapha)) * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={ayushKapha}
                        onChange={(e) => setAyushKapha(parseInt(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Action Trigger Button */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => runFeatureSimulation(activeModalFeature)}
                  className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 cursor-pointer disabled:opacity-50 ${
                    isDark
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 hover:brightness-110 shadow-cyan-500/20'
                      : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/30'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Running Backend AI Engine...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Execute {activeModalFeature.titleEn} (Live API)</span>
                    </>
                  )}
                </button>

                <div className="text-right">
                  <span className={`text-[10px] font-mono block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Endpoint: {activeModalFeature.endpoint}
                  </span>
                  <span className={`text-[10px] font-mono font-bold block ${isDark ? 'text-cyan-400' : 'text-sky-700'}`}>
                    Firebase: {activeModalFeature.firebaseCollection}
                  </span>
                </div>
              </div>

              {/* Firebase Status Pill */}
              {firebaseStatus && (
                <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                  isDark ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                }`}>
                  <span>{firebaseStatus}</span>
                  <Database className="w-4 h-4 shrink-0 text-emerald-500" />
                </div>
              )}

              {/* Live JSON Result Viewer */}
              {simulatorData && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 ${
                      isDark ? 'text-cyan-400' : 'text-sky-800'
                    }`}>
                      <FileCode2 className="w-4 h-4" />
                      <span>Live Backend Response & Clinical Artifact:</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(JSON.stringify(simulatorData, null, 2));
                        setCopiedKey(true);
                        setTimeout(() => setCopiedKey(false), 2000);
                        soundEngine.playClick();
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey ? 'Copied JSON' : 'Copy JSON'}</span>
                    </button>
                  </div>

                  <pre className={`p-4 rounded-2xl text-xs font-mono overflow-x-auto max-h-72 border leading-relaxed ${
                    isDark
                      ? 'bg-slate-950 text-emerald-400 border-slate-800'
                      : 'bg-slate-900 text-emerald-300 border-slate-800'
                  }`}>
                    {JSON.stringify(simulatorData, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            {/* Modal Bottom Footer */}
            <div className={`p-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${
              isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>FHIR R4 & ABDM Compliant Architecture</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalFeature(null)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  }`}
                >
                  Close Sandbox
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
