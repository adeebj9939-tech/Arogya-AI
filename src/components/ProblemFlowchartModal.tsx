import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileScan,
  Mic,
  Network,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
  FileText,
  HeartPulse,
} from 'lucide-react';
import { FLOWCHART_STEPS, PROBLEM_BREAKDOWN } from '../data/clinicalData';

interface ProblemFlowchartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartKiosk: () => void;
}

export const ProblemFlowchartModal: React.FC<ProblemFlowchartModalProps> = ({
  isOpen,
  onClose,
  onStartKiosk,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
                Problem Breakdown & Architecture Flowchart
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                  MediKiosk / Arogya AI Kiosk
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Solving the Indian Hospital 2-Minute OPD Bottleneck & Medical Document Fragmentation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          {/* Section 1: The Problem Breakdown in Simple Terms */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/40">
                1
              </span>
              <h3 className="text-base font-semibold text-white">
                The Problem in Simple Words (भारत के अस्पतालों की मुख्य समस्या)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1: Time Bottleneck */}
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-rose-400 mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-bold text-xs uppercase tracking-wider">2-Minute Consultation</span>
                  </div>
                  <h4 className="font-semibold text-rose-200 text-sm mb-1.5">
                    {PROBLEM_BREAKDOWN.coreIssue.headline}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    सरकारी अस्पतालों में रोज़ 4,000–10,000 मरीज आते हैं। डॉक्टर के पास प्रति मरीज सिर्फ 2 से 3 मिनट होते हैं जिसमें हिस्ट्री लेना, पुराने पर्चे पढ़ना, जांचना और दवा लिखना नामुमकिन हो जाता है।
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-rose-500/20 text-[11px] text-rose-300/80 font-mono">
                  🚨 Result: Missed Comorbidities & Diagnostic Errors
                </div>
              </div>

              {/* Card 2: Document Fragmentation */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    <FileText className="w-4 h-4" />
                    <span className="font-bold text-xs uppercase tracking-wider">Physical Paper Trail</span>
                  </div>
                  <h4 className="font-semibold text-amber-200 text-sm mb-1.5">
                    {PROBLEM_BREAKDOWN.recordsFragmentation.headline}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    मरीज हाथों में पुराने मुड़े हुए पर्चे, अलग-अलग लैब रिपोर्ट्स और डिस्चार्ज समरी लेकर आते हैं। डॉक्टर का आधा समय डॉक्टरों की कठिन लिखावट (Handwriting) पढ़ने में बर्बाद हो जाता है।
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-amber-500/20 text-[11px] text-amber-300/80 font-mono">
                  📁 Result: No chronological health timeline
                </div>
              </div>

              {/* Card 3: AYUSH Dashavidha Pariksha */}
              <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-teal-400 mb-2">
                    <HeartPulse className="w-4 h-4" />
                    <span className="font-bold text-xs uppercase tracking-wider">AYUSH Complexity</span>
                  </div>
                  <h4 className="font-semibold text-teal-200 text-sm mb-1.5">
                    {PROBLEM_BREAKDOWN.ayushBottleneck.headline}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    आयुर्वेद में प्रकृति, विकृति, अग्नि, कोष्ठ, आहार-विहार का विस्तृत 10-चरणीय (दशविध परीक्षा) इतिहास लेना पड़ता है। 2 मिनट में यह संभव नहीं है, जिससे पारंपरिक चिकित्सा की गहराई छूट जाती है।
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-teal-500/20 text-[11px] text-teal-300/80 font-mono">
                  🌿 Result: Abbreviated Ayurvedic assessment
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Flowchart of Kya Banana Hai */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-xs border border-cyan-500/40">
                2
              </span>
              <h3 className="text-base font-semibold text-white">
                The MediKiosk End-to-End Flowchart (सिस्टम कैसे काम करता है)
              </h3>
            </div>

            {/* Visual Flowchart Diagram */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/30 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
                {FLOWCHART_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between relative group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center text-xs font-mono font-bold">
                          {item.step}
                        </span>
                        <div className="text-cyan-400">
                          {idx === 0 && <ShieldCheck className="w-4 h-4" />}
                          {idx === 1 && <Mic className="w-4 h-4" />}
                          {idx === 2 && <FileScan className="w-4 h-4" />}
                          {idx === 3 && <Network className="w-4 h-4" />}
                          {idx === 4 && <Stethoscope className="w-4 h-4" />}
                        </div>
                      </div>
                      <h4 className="font-bold text-xs text-white mb-1 group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-snug">{item.sub}</p>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Connecting Flow Indicator */}
              <div className="hidden md:flex items-center justify-between px-6 text-xs text-cyan-400 font-mono">
                <span>[Patient in Waiting Hall]</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
                <span>[Conversational AI]</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
                <span>[OCR Document AI]</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
                <span>[ABDM FHIR Bundle]</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
                <span>[Physician Ready in 15s]</span>
              </div>
            </div>
          </div>

          {/* Section 3: Summary of the 10 Key Features */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              10 Core Features Integrated in this Platform
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-emerald-400 font-bold">1.</span>
                <span>Dual Voice + Touch Input (11 Indian Languages)</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-emerald-400 font-bold">2.</span>
                <span>Adaptive SOCRATES Questioning Engine</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-rose-400 font-bold">3.</span>
                <span>Emergency Red-Flag Triage Detection</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-teal-400 font-bold">4.</span>
                <span>AYUSH Dashavidha & Prakriti Pariksha</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-cyan-400 font-bold">5.</span>
                <span>Handwritten Prescription & Lab OCR</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-cyan-400 font-bold">6.</span>
                <span>Chronological Medical Record Timeline</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-amber-400 font-bold">7.</span>
                <span>Abnormal Value & Drug Allergy Warnings</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-indigo-400 font-bold">8.</span>
                <span>Physician-Ready 15-Second Summary EMR</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-emerald-400 font-bold">9.</span>
                <span>ABDM ABHA & FHIR Interoperability</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2">
                <span className="text-blue-400 font-bold">10.</span>
                <span>DPDP Act 2023 Audio-Guided Consent</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between sticky bottom-0 z-20">
          <div className="text-xs text-slate-400">
            Ready to experience the complete clinical intake flow?
          </div>
          <button
            onClick={() => {
              onClose();
              onStartKiosk();
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-xs tracking-wide flex items-center gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer transition-all hover:scale-105 active:scale-95"
          >
            <span>Launch Authentication & Clinical Intake</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
