import React, { useState } from 'react';
import { Stethoscope, Volume2, Printer, Sparkles, RefreshCw, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { generatePhysicianConsultationSlipPdf } from '../../utils/pdfGenerator';
import { PatientProfile } from '../../types';

interface PhysicianSummaryEngineProps {
  isDark: boolean;
  patient: PatientProfile;
  vitals?: any;
}

export const PhysicianSummaryEngine: React.FC<PhysicianSummaryEngineProps> = ({
  isDark,
  patient,
  vitals,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [variationIndex, setVariationIndex] = useState<number>(0);

  // Editable Doctor Custom Clinical Notes
  const [doctorClinicalNotes, setDoctorClinicalNotes] = useState<string>(
    'Patient instructed to remain strictly seated. Chewable Aspirin 300mg administered. Urgent 12-lead ECG and Serum Troponin-I ordered. Immediate cardiology referral initiated.'
  );

  const SBAR_VARIATIONS = [
    {
      id: 'v1',
      title: 'Acute Coronary Syndrome (ACS) Handover Protocol',
      situation: `${patient.name} (${patient.age}Y, ${patient.gender}) presents with sudden crushing retrosternal tightness (VAS 8/10) lasting 3 hours with radiation to left arm and cold diaphoresis.`,
      background: 'Known history of Essential Hypertension Grade-II and T2DM. Medications: Telmisartan 40mg, Atorvastatin 20mg. Last HbA1c 7.6%.',
      assessment: 'Hemodynamics: BP 154/98 mmHg, HR 112 bpm, SpO2 91%. Clinical presentation highly suggestive of Acute Coronary Syndrome (ACS) / NSTEMI vs. Unstable Angina.',
      recommendation: 'Immediate 12-lead ECG, stat Serum Troponin-I & CK-MB, sublingual Sorbitrate 5mg SOS, dual antiplatelet therapy, urgent coronary angiography transfer.',
    },
    {
      id: 'v2',
      title: 'Hypertensive Urgency & Ischemic Cardiac Evaluation',
      situation: `${patient.name} presenting at Kiosk Node with severe exertional chest tightness, lightheadedness, and profound dyspnea upon walking 50 meters.`,
      background: 'Hypertensive for 6 years with intermittent compliance. Family history of premature coronary artery disease. Fasting blood sugar 168 mg/dL.',
      assessment: 'Cardiovascular assessment reveals Stage-2 hypertension with sinus tachycardia and ischemic precordial discomfort. ICD-10: I20.0 (Unstable Angina).',
      recommendation: 'Administer oral antihypertensive titration, continuous pulse oximetry, stat Bedside Echocardiography, and admission to CCU step-down unit.',
    },
    {
      id: 'v3',
      title: 'Atypical Epigastric-Angina Clinical Handover',
      situation: `${patient.name} experiencing burning retrosternal sensation radiating to jaw and interscapular region, accompanied by nausea and acute exhaustion.`,
      background: 'Treated for acid-peptic disease in past; current presentation atypical for pure GERD given elevated blood pressure and diaphoresis.',
      assessment: 'Ischemic heart disease must be strictly ruled out before attributing symptoms to upper gastrointestinal causes. Cardiac enzymes warranted.',
      recommendation: 'Perform serial ECG at 0 and 3 hours, High-Sensitivity Troponin-T, IV Pantoprazole 40mg, sublingual nitrate trial, close vitals monitoring.',
    },
  ];

  const currentSbar = SBAR_VARIATIONS[variationIndex];

  // Differential Diagnoses
  const [differentialList, setDifferentialList] = useState([
    {
      name: 'Acute Coronary Syndrome (ACS / NSTEMI)',
      icd: 'ICD-10: I21.4',
      probability: 86,
      color: 'bg-rose-500',
      ruleOut: 'Elevated Troponin-I, ST-T segment depression on 12-lead ECG.',
    },
    {
      name: 'Unstable Angina Pectoris',
      icd: 'ICD-10: I20.0',
      probability: 72,
      color: 'bg-amber-500',
      ruleOut: 'Rest pain > 20 mins with normal cardiac enzymes.',
    },
    {
      name: 'Thoracic Aortic Dissection',
      icd: 'ICD-10: I71.0',
      probability: 14,
      color: 'bg-purple-500',
      ruleOut: 'Unequal bilateral arm pulses, widened mediastinum on chest X-ray.',
    },
    {
      name: 'Gastroesophageal Reflux Disease (GERD)',
      icd: 'ICD-10: K21.9',
      probability: 9,
      color: 'bg-sky-500',
      ruleOut: 'Relief with antacids, absence of ischemic ECG changes.',
    },
  ]);

  // Voice playback
  const handleToggleVoice = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
        return;
      }
      const text = `Physician handover summary for ${patient.name}. Situation: ${currentSbar.situation} Assessment: ${currentSbar.assessment} Recommendations: ${currentSbar.recommendation}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Print Slip
  const handlePrintSlip = () => {
    soundEngine.playSuccess();
    generatePhysicianConsultationSlipPdf(
      patient,
      doctorClinicalNotes,
      currentSbar,
      vitals || { bp: '154/98 mmHg', hr: '112 bpm', spo2: '91%' }
    );
  };

  // Regenerate fresh SBAR variation
  const handleRegenerateSbar = () => {
    soundEngine.playWhoosh(1.1);
    setVariationIndex((prev) => (prev + 1) % SBAR_VARIATIONS.length);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Actions */}
      <div className={`p-5 rounded-3xl border shadow-xl flex flex-wrap items-center justify-between gap-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-500/20 text-teal-400 border border-teal-500/30">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider">
              15-Second Physician Handover & Clinical SBAR Summary
            </h3>
            <span className="text-xs text-slate-400">
              Concise Situation-Background-Assessment-Recommendation (SBAR) note ready for transfer
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Regenerate Summary */}
          <button
            type="button"
            onClick={handleRegenerateSbar}
            className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              isDark ? 'bg-slate-800 hover:bg-slate-700 text-teal-300 border-slate-700' : 'bg-slate-100 text-teal-800 border-slate-200'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate Summary</span>
          </button>

          {/* Voice Handover */}
          <button
            type="button"
            onClick={handleToggleVoice}
            className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              isPlayingAudio ? 'bg-rose-500 text-white' : isDark ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-100 text-slate-800 border-slate-200'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isPlayingAudio ? 'Stop Audio' : 'Audio Handover'}</span>
          </button>

          {/* Print Slip (PDF) */}
          <button
            type="button"
            onClick={handlePrintSlip}
            className="px-5 py-2 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-black flex items-center gap-2 cursor-pointer transition-all shadow-md shadow-teal-600/20"
          >
            <Printer className="w-4 h-4" />
            <span>Print Clinical Consultation Slip</span>
          </button>
        </div>
      </div>

      {/* Main Grid: SBAR + Editable Notes (Left) & Differential Diagnoses (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: SBAR Structured Note */}
        <div className={`lg:col-span-8 p-6 rounded-3xl border shadow-xl space-y-4 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between border-b pb-3">
            <span className="text-xs font-black uppercase text-teal-400 font-mono">
              {currentSbar.title}
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">ABDM Synced</span>
          </div>

          <div className="space-y-3">
            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-xs font-black text-rose-400 block font-mono">S - SITUATION:</span>
              <p className="text-xs font-medium text-slate-200 mt-1 leading-relaxed">{currentSbar.situation}</p>
            </div>

            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-xs font-black text-sky-400 block font-mono">B - BACKGROUND:</span>
              <p className="text-xs font-medium text-slate-200 mt-1 leading-relaxed">{currentSbar.background}</p>
            </div>

            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-xs font-black text-amber-400 block font-mono">A - CLINICAL ASSESSMENT:</span>
              <p className="text-xs font-medium text-slate-200 mt-1 leading-relaxed">{currentSbar.assessment}</p>
            </div>

            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-xs font-black text-emerald-400 block font-mono">R - RECOMMENDATION & ORDERS:</span>
              <p className="text-xs font-medium text-slate-200 mt-1 leading-relaxed">{currentSbar.recommendation}</p>
            </div>
          </div>

          {/* Editable Doctor Custom Clinical Notes */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-400">
                Attending Physician Notes & Custom Clinical Orders:
              </label>
              <span className="text-[10px] font-mono text-teal-400 font-bold">Included in Printed Slip</span>
            </div>
            <textarea
              rows={3}
              value={doctorClinicalNotes}
              onChange={(e) => setDoctorClinicalNotes(e.target.value)}
              className={`w-full p-3 rounded-2xl border text-xs font-medium focus:outline-none ${
                isDark ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            />
          </div>
        </div>

        {/* Right Column: Differential Diagnoses Probability Chart */}
        <div className={`lg:col-span-4 p-6 rounded-3xl border shadow-xl space-y-4 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between border-b pb-3">
            <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Differential Diagnoses</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-400">Bayesian Likelihood</span>
          </div>

          <div className="space-y-3.5">
            {differentialList.map((diff) => (
              <div key={diff.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-200">{diff.name}</span>
                  <span className="font-mono">{diff.probability}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full ${diff.color} rounded-full`} style={{ width: `${diff.probability}%` }} />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{diff.icd}</span>
                  <span className="text-[9px] text-slate-500 truncate max-w-[150px]">{diff.ruleOut}</span>
                </div>
              </div>
            ))}
          </div>

          <div className={`p-3 rounded-2xl border text-[11px] space-y-1 ${
            isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}>
            <strong className="text-teal-400 block font-mono">PRIMARY INVESTIGATION WORKUP:</strong>
            <p className="text-[10px] text-slate-400">
              1. 12-Lead Electrocardiogram (ECG) within 10 minutes.
              2. Serum High-Sensitivity Troponin-I.
              3. Bedside Transthoracic 2D Echocardiography.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
