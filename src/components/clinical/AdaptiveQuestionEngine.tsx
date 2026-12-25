import React, { useState } from 'react';
import { HelpCircle, ChevronRight, ChevronLeft, Sparkles, AlertCircle, CheckCircle, Volume2 } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface AdaptiveQuestionEngineProps {
  isDark: boolean;
  patientName: string;
  onQuestionCompleted?: (history: any[]) => void;
}

export const AdaptiveQuestionEngine: React.FC<AdaptiveQuestionEngineProps> = ({
  isDark,
  patientName,
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [painVasScale, setPainVasScale] = useState<number>(8);
  const [customInputText, setCustomInputText] = useState<string>('');

  const QUESTION_STAGES = [
    {
      stepNumber: 1,
      title: 'Site & Radiation (स्थान एवं प्रसार)',
      question: 'Does the chest heaviness or discomfort radiate to any other body region?',
      options: [
        'Radiating to left shoulder, arm and jaw (बाईं बांह, कंधे व जबड़े में)',
        'Localised strictly under the sternum / center chest (केवल सीने के बीच)',
        'Radiating through to the back / interscapular region (पीठ की ओर)',
        'Radiating down towards the epigastrium / stomach (पेट की ओर)',
      ],
      selectedAnswer: 'Radiating to left shoulder, arm and jaw (बाईं बांह, कंधे व जबड़े में)',
      rationale: 'Radiation to the left arm and jaw carries an LR+ of 2.6 for Acute Myocardial Infarction.',
    },
    {
      stepNumber: 2,
      title: 'Character & Sensation (दर्द का स्वरूप)',
      question: 'How would you describe the sensation or quality of the discomfort?',
      options: [
        'Crushing, heavy pressure like a heavy weight (भारी दबाव / जकड़न)',
        'Sharp, stabbing pain with deep inspiration (नुकीला / चुभन भरा)',
        'Burning sensation with acid reflux / sour burps (खट्टी डकार व जलन)',
        'Dull, aching soreness persisting for days (हल्का लगातार दर्द)',
      ],
      selectedAnswer: 'Crushing, heavy pressure like a heavy weight (भारी दबाव / जकड़न)',
      rationale: 'Crushing retrosternal pressure is the classic hallmark of ischemic angina / coronary insufficiency.',
    },
    {
      stepNumber: 3,
      title: 'Onset & Duration (शुरुआत एवं समयावधि)',
      question: 'When did this episode begin and what were you doing at onset?',
      options: [
        'Sudden onset during rest/morning (~3 hours ago) (अचानक सुबह विश्राम में)',
        'Triggered by physical exertion or climbing stairs (शारीरिक श्रम के दौरान)',
        'Developed gradually over 2-3 days with coughing (खांसी के साथ धीरे-धीरे)',
        'Triggered immediately after a heavy oily meal (भारी भोजन के पश्चात)',
      ],
      selectedAnswer: 'Sudden onset during rest/morning (~3 hours ago) (अचानक सुबह विश्राम में)',
      rationale: 'Unprovoked rest onset persisting > 30 minutes indicates high likelihood of acute plaque rupture / NSTEMI.',
    },
    {
      stepNumber: 4,
      title: 'Associated Autonomic Symptoms (संबद्ध लक्षण)',
      question: 'Are you experiencing any of these accompanying red-flag symptoms?',
      options: [
        'Profuse cold sweating (diaphoresis) & breathlessness (अत्यधिक ठंडा पसीना व सांस फूलना)',
        'Dizziness, lightheadedness or near-syncope (चक्कर व बेहोशी का अहसास)',
        'Palpitations or rapid fluttering heartbeat (दिल की तेज धड़कन)',
        'Nausea and severe upper abdominal bloating (मतली व उल्टी जैसा)',
      ],
      selectedAnswer: 'Profuse cold sweating (diaphoresis) & breathlessness (अत्यधिक ठंडा पसीना व सांस फूलना)',
      rationale: 'Diaphoresis combined with acute chest pain is strongly predictive of acute coronary occlusion.',
    },
  ];

  const [questionData, setQuestionData] = useState(QUESTION_STAGES);

  const currentStage = questionData[activeStep];
  const progressPercent = ((activeStep + 1) / questionData.length) * 100;

  const handleSelectOption = (option: string) => {
    soundEngine.playClick();
    const updated = [...questionData];
    updated[activeStep].selectedAnswer = option;
    setQuestionData(updated);
  };

  const handleNextStep = () => {
    if (activeStep < questionData.length - 1) {
      setActiveStep((prev) => prev + 1);
      soundEngine.playWhoosh(1.1);
    } else {
      soundEngine.playSuccess();
    }
  };

  const handlePrevStep = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
      soundEngine.playClick();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Dynamic Question Stepper & Options */}
      <div className={`lg:col-span-8 p-6 rounded-3xl border shadow-xl flex flex-col justify-between space-y-6 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div>
          {/* Header & Step Tracker */}
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider">
                  AI Dynamic SOCRATES Question Progression
                </h3>
                <span className="text-xs text-slate-400">
                  Step {activeStep + 1} of {questionData.length}: {currentStage.title}
                </span>
              </div>
            </div>

            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-purple-500/20 text-purple-300">
              {progressPercent}% Completed
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-slate-800 my-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Active Question Box */}
          <div className={`p-4 rounded-2xl border my-3 space-y-3 ${
            isDark ? 'bg-slate-950 border-purple-500/40' : 'bg-purple-50/50 border-purple-200'
          }`}>
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-400 block font-mono">
              AI Clinical Inquiry:
            </span>
            <p className="text-sm sm:text-base font-bold leading-relaxed text-slate-100">
              "{currentStage.question}"
            </p>
          </div>

          {/* Answer Options Grid */}
          <div className="space-y-2.5 my-4">
            {currentStage.options.map((opt, idx) => {
              const isSelected = currentStage.selectedAnswer === opt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? isDark
                        ? 'bg-purple-950/80 border-purple-400 text-white ring-2 ring-purple-500/40 shadow-lg shadow-purple-500/10'
                        : 'bg-purple-100 border-purple-500 text-purple-950 ring-2 ring-purple-400 shadow-md font-bold'
                      : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                      isSelected ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isSelected && <CheckCircle className="w-4 h-4 text-purple-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Clinical Rationale Note */}
          <div className={`p-3 rounded-xl border flex items-start gap-2 text-xs ${
            isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-purple-300">Clinical Rationale:</strong> {currentStage.rationale}
            </div>
          </div>
        </div>

        {/* Step Navigation Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={activeStep === 0}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              activeStep === 0
                ? 'opacity-40 cursor-not-allowed text-slate-500'
                : isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Question</span>
          </button>

          <div className="flex items-center gap-1">
            {questionData.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setActiveStep(i);
                  soundEngine.playClick();
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeStep === i ? 'w-6 bg-purple-500' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNextStep}
            className="px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-lg shadow-purple-500/20 cursor-pointer"
          >
            <span>{activeStep === questionData.length - 1 ? 'Complete Assessment' : 'Next Question'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right: Pain Severity Slider (VAS) & Differential Trajectory */}
      <div className="lg:col-span-4 space-y-6">
        {/* Pain Severity VAS 1-10 */}
        <div className={`p-5 rounded-3xl border shadow-xl space-y-4 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
              Visual Analogue Scale (VAS)
            </span>
            <span className={`text-sm font-black font-mono px-2.5 py-0.5 rounded-full ${
              painVasScale >= 7
                ? 'bg-rose-500 text-white animate-pulse'
                : painVasScale >= 4
                ? 'bg-amber-500 text-slate-950'
                : 'bg-emerald-500 text-white'
            }`}>
              {painVasScale} / 10 • {painVasScale >= 7 ? 'Severe' : painVasScale >= 4 ? 'Moderate' : 'Mild'}
            </span>
          </div>

          <div>
            <input
              type="range"
              min={1}
              max={10}
              value={painVasScale}
              onChange={(e) => {
                setPainVasScale(Number(e.target.value));
                soundEngine.playClick();
              }}
              className="w-full accent-purple-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>1 (Minimal)</span>
              <span>5 (Moderate)</span>
              <span>10 (Unbearable)</span>
            </div>
          </div>
        </div>

        {/* Logged Inquiry History */}
        <div className={`p-5 rounded-3xl border shadow-xl space-y-3 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <span className="text-xs font-black uppercase tracking-wider text-purple-400 block border-b pb-2">
            Recorded Clinical Answers:
          </span>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {questionData.map((q, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border text-[11px] space-y-0.5 ${
                  isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-purple-400 font-mono text-[9px] font-bold">
                  <span>STEP {q.stepNumber}: {q.title}</span>
                </div>
                <strong className="block text-slate-200">{q.selectedAnswer}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
