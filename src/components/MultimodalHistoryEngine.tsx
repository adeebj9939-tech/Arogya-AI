import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  AlertTriangle,
  HeartPulse,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  Activity,
  ShieldAlert,
  HelpCircle,
  Stethoscope,
  Clock,
  Flame,
  Scale,
  RefreshCw,
  Plus,
} from 'lucide-react';
import {
  ClinicalHistorySession,
  PatientProfile,
  SupportedLanguage,
  SocratesHistory,
  AyushPariksha,
} from '../types';
import { SUPPORTED_LANGUAGES } from '../data/clinicalData';
import { soundEngine } from '../audio/soundEngine';
import { ThemeToggle } from './ThemeToggle';

interface MultimodalHistoryEngineProps {
  patient: PatientProfile;
  language: SupportedLanguage;
  session: ClinicalHistorySession;
  onUpdateSession: (updated: Partial<ClinicalHistorySession>) => void;
  onProceedToScanner: () => void;
  onBackToAuth: () => void;
}

export const MultimodalHistoryEngine: React.FC<MultimodalHistoryEngineProps> = ({
  patient,
  language,
  session,
  onUpdateSession,
  onProceedToScanner,
  onBackToAuth,
}) => {
  const [activeMode, setActiveMode] = useState<'allopathic' | 'ayush'>(session.mode || 'allopathic');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechTranscript, setSpeechTranscript] = useState<string>('');
  const [activeSocratesStep, setActiveSocratesStep] = useState<number>(0);
  const [isAiProcessing, setIsAiProcessing] = useState<boolean>(false);

  // Chief complaint input state
  const [complaintText, setComplaintText] = useState<string>('Retrosternal Chest Heaviness on Exertion');
  const [complaintDuration, setComplaintDuration] = useState<string>('3 Weeks');
  const [complaintSeverity, setComplaintSeverity] = useState<'Mild' | 'Moderate' | 'Severe'>('Severe');

  // SOCRATES state
  const [socrates, setSocrates] = useState<SocratesHistory>(session.socrates);

  // AYUSH state
  const [ayush, setAyush] = useState<AyushPariksha>(
    session.ayush || {
      prakriti: 'Vata-Pitta',
      vikriti: 'Pitta-Vata Prakopa with Rasa-Vaha Srotas Dushti',
      agni: 'Vishamagni',
      koshtha: 'Krura',
      sara: 'Madhyama',
      satmya: 'Dvi-Rasa',
      aharaShakti: 'Madhyama',
      vyayamaShakti: 'Avara',
      viharaLifestyle: ['Late sleeping (after 1 AM)', 'Irregular meals'],
      nidanaFactors: ['Ati-Lavana Ahara', 'High Stress'],
    }
  );

  // Red Flag Alert detection state
  const [redFlagDetected, setRedFlagDetected] = useState<boolean>(true);

  // Speech Recognition Ref
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition (ASR)
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      const langInfo = SUPPORTED_LANGUAGES.find((l) => l.code === language);
      recognition.lang = langInfo?.voiceCode || 'hi-IN';

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setSpeechTranscript(transcript);

        // Analyze for red flags in speech
        if (
          transcript.toLowerCase().includes('chest pain') ||
          transcript.toLowerCase().includes('seena') ||
          transcript.toLowerCase().includes('chhati') ||
          transcript.toLowerCase().includes('breathless') ||
          transcript.toLowerCase().includes('saans') ||
          transcript.toLowerCase().includes('dil')
        ) {
          setRedFlagDetected(true);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        soundEngine.playSuccess();
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, [language]);

  const toggleListening = () => {
    soundEngine.init();
    if (!recognitionRef.current) {
      // Fallback simulation
      setIsListening(!isListening);
      if (!isListening) {
        setSpeechTranscript('Listening...');
        setTimeout(() => {
          setSpeechTranscript('मुझे 3 हफ्तों से सीने में भारीपन और पसीना आ रहा है चलने पर।');
          setIsListening(false);
          soundEngine.playSuccess();
        }, 3000);
      }
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setSpeechTranscript('');
      try {
        recognitionRef.current.start();
        setIsListening(true);
        soundEngine.playClick();
      } catch (e) {
        setIsListening(false);
      }
    }
  };

  // TTS Read Aloud Question
  const speakQuestion = (text: string) => {
    try {
      soundEngine.init();
      soundEngine.playClick();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        const langInfo = SUPPORTED_LANGUAGES.find((l) => l.code === language);
        utterance.lang = langInfo?.voiceCode || 'hi-IN';
        utterance.rate = 0.92;
        window.speechSynthesis.speak(utterance);
      }
    } catch {}
  };

  // SOCRATES Question Steps
  const socratesSteps = [
    {
      key: 'site',
      labelEn: 'Site (दर्द या तकलीफ़ का स्थान कहाँ है?)',
      questionEn: 'Where is the pain or discomfort located exactly?',
      questionHi: 'आपको दर्द या बेचैनी शरीर में ठीक किस जगह महसूस हो रही है?',
      options: [
        'Central Retrosternal Chest (सीने के बीच में)',
        'Left Chest / Precordial (बाईं तरफ)',
        'Epigastric / Upper Abdomen (पेट के ऊपरी हिस्से में)',
        'Throat / Jaw / Neck (गले और जबड़े में)',
        'Diffuse / All Over Body (पूरे शरीर में)',
      ],
      currentVal: socrates.site,
      onSelect: (opt: string) => setSocrates((prev) => ({ ...prev, site: opt })),
    },
    {
      key: 'onset',
      labelEn: 'Onset & Duration (यह कब और कैसे शुरू हुआ?)',
      questionEn: 'When and how did this symptom begin?',
      questionHi: 'यह समस्या कब शुरू हुई और क्या यह अचानक हुई या धीरे-धीरे बढ़ी?',
      options: [
        'Gradual over 3 Weeks, worse on exertion (3 हफ्ते से धीरे-धीरे बढ़ी)',
        'Sudden acute onset (< 2 Hours ago) [🚨 Emergency]',
        'Intermittent episodes for 2 Months (रुक-रुक कर 2 महीने से)',
        'Only after meals or fast walking (सिर्फ भारी खाने या तेज़ चलने पर)',
      ],
      currentVal: socrates.onset,
      onSelect: (opt: string) => setSocrates((prev) => ({ ...prev, onset: opt })),
    },
    {
      key: 'character',
      labelEn: 'Character (दर्द का अहसास कैसा है?)',
      questionEn: 'What does the pain or heaviness feel like?',
      questionHi: 'दर्द किस प्रकार का है? क्या भारीपन, चुभन, जलन या दबाव जैसा लगता है?',
      options: [
        'Squeezing / Constricting Band (सीने पर भारी दबाव या कसाव)',
        'Sharp / Stabbing needle-like (तेज़ चुभन जैसा)',
        'Burning sensation (खट्टी डकार व जलन - Amlapitta)',
        'Dull continuous ache (हल्का लगातार दर्द)',
      ],
      currentVal: socrates.character,
      onSelect: (opt: string) => setSocrates((prev) => ({ ...prev, character: opt })),
    },
    {
      key: 'radiation',
      labelEn: 'Radiation (क्या दर्द कहीं और फैलता है?)',
      questionEn: 'Does the discomfort radiate or spread to other areas?',
      questionHi: 'क्या यह दर्द बाएं कंधे, हाथ, पीठ या जबड़े की तरफ जाता है?',
      options: [
        'Radiates to Left Shoulder, Arm & Jaw (बाएं हाथ व जबड़े की ओर)',
        'Radiates straight through to the Back (पीठ की तरफ)',
        'Localized, does not radiate (कहीं नहीं फैलता, एक जगह रहता है)',
        'Radiates to Epigastrium (पेट की तरफ)',
      ],
      currentVal: socrates.radiation,
      onSelect: (opt: string) => setSocrates((prev) => ({ ...prev, radiation: opt })),
    },
    {
      key: 'associations',
      labelEn: 'Associated Symptoms (साथ में अन्य कौन-से लक्षण हैं?)',
      questionEn: 'Are there any other associated symptoms?',
      questionHi: 'क्या इसके साथ पसीना, सांस फूलना या चक्कर जैसा महसूस होता है?',
      options: [
        'Cold Sweating & Dyspnea (ठंडा पसीना और सांस फूलना)',
        'Palpitations & Anxiety (घबराहट व दिल की तेज़ धड़कन)',
        'Nausea & Vomiting (उल्टी या जी मिचलाना)',
        'Dizziness / Lightheadedness (चक्कर आना)',
      ],
      currentVal: socrates.associations.join(', '),
      onSelect: (opt: string) =>
        setSocrates((prev) => ({
          ...prev,
          associations: prev.associations.includes(opt)
            ? prev.associations.filter((a) => a !== opt)
            : [...prev.associations, opt],
        })),
    },
  ];

  const handleSaveAndProceed = () => {
    soundEngine.init();
    soundEngine.playSuccess();
    onUpdateSession({
      mode: activeMode,
      chiefComplaints: [
        {
          symptom: complaintText,
          duration: complaintDuration,
          severity: complaintSeverity,
        },
      ],
      socrates,
      ayush,
    });
    onProceedToScanner();
  };

  const currentStepData = socratesSteps[activeSocratesStep];

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(6,182,212,0.12),rgba(255,255,255,0))] pointer-events-none" />

      {/* Top Header */}
      <header className="w-full px-6 py-4 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToAuth}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            ←
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Step 2: Multimodal Clinical History Intake
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                Patient: {patient.name} ({patient.age}y / {patient.gender})
              </span>
            </div>
            <p className="text-xs text-slate-400">
              ABHA: <span className="font-mono text-cyan-400">{patient.abhaAddress}</span> • OPD Queue Token: #42
            </p>
          </div>
        </div>

        {/* Header Right Actions: Mode Selector & Theme Toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mode Selector: Allopathic vs AYUSH */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                setActiveMode('allopathic');
                soundEngine.playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeMode === 'allopathic'
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Allopathic</span>
            </button>

            <button
              onClick={() => {
                setActiveMode('ayush');
                soundEngine.playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeMode === 'ayush'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5" />
              <span>AYUSH (दशविध)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 z-10">
        {/* Left Column: Conversational Voice & Red-Flag Triage Status (4 Cols) */}
        <div className="lg:col-span-4 space-y-4 flex flex-col">
          {/* Emergency Red-Flag Triage Alert Card */}
          {redFlagDetected && (
            <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/50 shadow-xl backdrop-blur-xl animate-in slide-in-from-top-2">
              <div className="flex items-center gap-2 text-rose-400 mb-1.5">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
                <span className="font-extrabold text-xs uppercase tracking-wider">
                  🚨 Priority Triage Red-Flag Alert
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-snug">
                Patient reports <strong>Exertional Angina with Diaphoresis</strong>. Automatic 12-Lead ECG prioritized before general consultation.
              </p>
              <div className="mt-2.5 pt-2 border-t border-rose-500/20 flex items-center justify-between text-[11px]">
                <span className="text-rose-300 font-mono">Triage Grade: Class-III (Priority)</span>
                <span className="px-2 py-0.5 rounded bg-rose-500/30 text-rose-200 font-bold">Alert Sent</span>
              </div>
            </div>
          )}

          {/* Voice Input Interaction Hub */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                    Dual Voice Input (बोलकर बताएं)
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-cyan-400">
                  {SUPPORTED_LANGUAGES.find((l) => l.code === language)?.nativeName}
                </span>
              </div>

              {/* Big Interactive Mic Button */}
              <div className="flex flex-col items-center justify-center my-4 py-4">
                <button
                  onClick={toggleListening}
                  className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl cursor-pointer ${
                    isListening
                      ? 'bg-rose-500 text-white ring-8 ring-rose-500/30 animate-pulse scale-110'
                      : 'bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 hover:scale-105 active:scale-95 shadow-cyan-500/30'
                  }`}
                >
                  {isListening ? <Mic className="w-8 h-8" /> : <MicOff className="w-8 h-8" />}
                </button>
                <span className="text-xs font-semibold mt-3 text-slate-300">
                  {isListening ? 'Listening in Indian Accent...' : 'Tap Mic to Speak (माइक दबाएं)'}
                </span>
                <span className="text-[11px] text-slate-500 text-center mt-1">
                  Supports natural spoken Hindi, English, Bengali, Tamil, etc.
                </span>
              </div>

              {/* Live Speech Recognition Transcript Box */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span>Live ASR Transcript:</span>
                  {speechTranscript && (
                    <span className="text-[10px] text-emerald-400">Captured</span>
                  )}
                </div>
                <p className="text-slate-200 font-medium italic min-h-[42px]">
                  {speechTranscript || '"चलने पर सीने में भारीपन होता है और सांस फूलती है..."'}
                </p>
              </div>
            </div>

            {/* Quick Voice Audio Prompt */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Audio Question Prompts:</span>
              <button
                onClick={() =>
                  speakQuestion(
                    language === 'hi'
                      ? currentStepData.questionHi
                      : currentStepData.questionEn
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play Question</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Structured Clinical Reasoning Tabs (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          {activeMode === 'allopathic' ? (
            /* --- ALLOPATHIC SOCRATES INTAKE --- */
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex-1 flex flex-col justify-between">
              <div>
                {/* SOCRATES Step Navigation Tabs */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 overflow-x-auto gap-2">
                  {socratesSteps.map((step, idx) => (
                    <button
                      key={step.key}
                      onClick={() => {
                        setActiveSocratesStep(idx);
                        soundEngine.playClick();
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        activeSocratesStep === idx
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {step.key.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Active Question Banner */}
                <div className="mb-5 p-4 rounded-xl bg-slate-950/80 border border-cyan-500/20">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                    SOCRATES Clinical Inquiry ({activeSocratesStep + 1} of {socratesSteps.length})
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white mt-1">
                    {language === 'hi' ? currentStepData.questionHi : currentStepData.questionEn}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{currentStepData.labelEn}</p>
                </div>

                {/* Touch Guided Choice Options (Touchscreen Accessibility) */}
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-slate-400 block mb-1">
                    Touch Selection (सुविधा के लिए विकल्प चुनें):
                  </span>
                  {currentStepData.options.map((option, idx) => {
                    const isSelected =
                      currentStepData.currentVal === option ||
                      currentStepData.currentVal?.includes(option);
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          currentStepData.onSelect(option);
                          soundEngine.playClick();
                        }}
                        className={`w-full p-3.5 rounded-xl text-left text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-950/40 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/10'
                            : 'bg-slate-950 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                      </button>
                    );
                  })}
                </div>

                {/* Severity Slider (1-10) */}
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-300">
                      Pain / Discomfort Severity (दर्द की तीव्रता 1-10)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold">
                      {socrates.severityScore} / 10
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={socrates.severityScore}
                    onChange={(e) =>
                      setSocrates({ ...socrates, severityScore: parseInt(e.target.value) })
                    }
                    className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>1: Mild Discomfort</span>
                    <span>5: Moderate</span>
                    <span className="text-rose-400 font-bold">10: Severe / Unbearable</span>
                  </div>
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  disabled={activeSocratesStep === 0}
                  onClick={() => setActiveSocratesStep((prev) => prev - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  Previous Question
                </button>

                {activeSocratesStep < socratesSteps.length - 1 ? (
                  <button
                    onClick={() => {
                      setActiveSocratesStep((prev) => prev + 1);
                      soundEngine.playClick();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/20"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSaveAndProceed}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Proceed to Document Scanner (पर्चे स्कैन करें)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* --- DEDICATED AYUSH / AYURVEDIC DASHAVIDHA PARIKSHA --- */
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-teal-500/30 shadow-xl flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      Dashavidha Pariksha (दशविध परीक्षा एवं प्रकृति निर्धारण)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Standardized Ayurvedic Intake Protocol: Prakriti, Agni, Koshtha & Ahara-Vihara
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Prakriti */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <label className="block font-bold text-teal-300 mb-1">
                      1. Prakriti (शारीरिक प्रकृति)
                    </label>
                    <select
                      value={ayush.prakriti}
                      onChange={(e) =>
                        setAyush({ ...ayush, prakriti: e.target.value as any })
                      }
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white font-medium focus:outline-none focus:border-teal-400"
                    >
                      <option value="Vata">Vata (वात प्रधान)</option>
                      <option value="Pitta">Pitta (पित्त प्रधान)</option>
                      <option value="Kapha">Kapha (कफ प्रधान)</option>
                      <option value="Vata-Pitta">Vata-Pitta (वात-पित्त)</option>
                      <option value="Pitta-Kapha">Pitta-Kapha (पित्त-कफ)</option>
                      <option value="Vata-Kapha">Vata-Kapha (वात-कफ)</option>
                      <option value="Tridosha">Tridoshaja (सम त्रिदोष)</option>
                    </select>
                  </div>

                  {/* Agni */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <label className="block font-bold text-teal-300 mb-1">
                      2. Agni (पाचन अग्नि क्षमता)
                    </label>
                    <select
                      value={ayush.agni}
                      onChange={(e) =>
                        setAyush({ ...ayush, agni: e.target.value as any })
                      }
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white font-medium focus:outline-none focus:border-teal-400"
                    >
                      <option value="Samagni">Samagni (संतुलित पाचन अग्नि)</option>
                      <option value="Vishamagni">Vishamagni (अनियमित, गैस व अफरा)</option>
                      <option value="Tikshnagni">Tikshnagni (अत्यधिक तीव्र, जलन/अम्लपित्त)</option>
                      <option value="Mandagni">Mandagni (मंद पाचन, भारीपन)</option>
                    </select>
                  </div>

                  {/* Koshtha */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <label className="block font-bold text-teal-300 mb-1">
                      3. Koshtha (मल निष्कासन / पेट का स्वभाव)
                    </label>
                    <select
                      value={ayush.koshtha}
                      onChange={(e) =>
                        setAyush({ ...ayush, koshtha: e.target.value as any })
                      }
                      className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white font-medium focus:outline-none focus:border-teal-400"
                    >
                      <option value="Krura">Krura Koshtha (कठिन मल / पुराना कब्ज)</option>
                      <option value="Madhyama">Madhyama Koshtha (सामान्य)</option>
                      <option value="Mridu">Mridu Koshtha (कोमल / शीघ्र दस्त)</option>
                    </select>
                  </div>

                  {/* Ahara & Vyayama Shakti */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <label className="block font-bold text-teal-300 mb-1">
                      4. Ahara & Vyayama Shakti (आहार व व्यायाम शक्ति)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={ayush.aharaShakti}
                        onChange={(e) =>
                          setAyush({ ...ayush, aharaShakti: e.target.value as any })
                        }
                        className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                      >
                        <option value="Pravara">Ahara: Pravara (उत्तम)</option>
                        <option value="Madhyama">Ahara: Madhyama (मध्यम)</option>
                        <option value="Avara">Ahara: Avara (हीन/कम)</option>
                      </select>
                      <select
                        value={ayush.vyayamaShakti}
                        onChange={(e) =>
                          setAyush({ ...ayush, vyayamaShakti: e.target.value as any })
                        }
                        className="w-full p-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                      >
                        <option value="Pravara">Vyayama: Pravara</option>
                        <option value="Madhyama">Vyayama: Madhyama</option>
                        <option value="Avara">Vyayama: Avara (शून्य)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Ahara-Vihara Lifestyle Assessment */}
                <div className="mt-4 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                  <label className="block font-bold text-teal-300 mb-1.5">
                    5. Ahara-Vihara (आहार-विहार एवं जीवनशैली निदान)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                    {[
                      'Ati-Lavana Ahara (अधिक नमक/नमकीन)',
                      'Diwaswapna (दोपहर में सोना)',
                      'Ratri-Jagarana (देर रात जागना)',
                      'Ati-Chinta (मानसिक तनाव/चिंता)',
                      'Irregular Meal Timings (विषमाशन)',
                      'Sedentary Habit (व्यायामहीनता)',
                    ].map((factor, i) => (
                      <div
                        key={i}
                        className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                        <span>{factor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AYUSH Save Button */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={handleSaveAndProceed}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer hover:scale-105 transition-all"
                >
                  <span>Save AYUSH Intake & Scan Documents</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer System Status */}
      <footer className="w-full px-6 py-3 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl text-center text-xs text-slate-500 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>Conversational Clinical Dialogue Manager Active • Bhashini ASR Model</span>
        </div>
        <div className="text-[11px] font-mono">
          Session ID: {session.sessionId}
        </div>
      </footer>
    </div>
  );
};
