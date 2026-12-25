import React, { useState } from 'react';
import {
  FileScan,
  UploadCloud,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Stethoscope,
  Pill,
  Activity,
  Maximize2,
  Clock,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { MedicalDocument, MedicalEntity, PatientProfile } from '../types';
import { soundEngine } from '../audio/soundEngine';
import { ThemeToggle } from './ThemeToggle';

interface DocumentOcrPipelineProps {
  patient: PatientProfile;
  documents: MedicalDocument[];
  onAddDocument: (doc: MedicalDocument) => void;
  onProceedToDoctorSummary: () => void;
  onBackToHistory: () => void;
}

export const DocumentOcrPipeline: React.FC<DocumentOcrPipelineProps> = ({
  patient,
  documents,
  onAddDocument,
  onProceedToDoctorSummary,
  onBackToHistory,
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string>(documents[0]?.id || 'DOC-001');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [filterType, setFilterType] = useState<string>('all');

  const activeDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  // Simulate scanning a new physical medical record
  const handleSimulateNewScan = () => {
    setIsScanning(true);
    soundEngine.init();
    soundEngine.playWhoosh(1.4);

    setTimeout(() => {
      setIsScanning(false);
      soundEngine.playSuccess();

      const newDoc: MedicalDocument = {
        id: `DOC-00${documents.length + 1}`,
        title: 'Max Super Speciality - 2D Echocardiography Report',
        type: 'imaging_scan',
        date: '2026-08-10',
        doctorName: 'Dr. Alok Verma (MD, DM Echo)',
        hospitalName: 'Max Heart & Vascular Institute',
        originalFileName: 'echo_report_aug2026.pdf',
        ocrExtractedText: `2D TRANSTHORACIC ECHOCARDIOGRAPHY:
• Left Ventricular Ejection Fraction (LVEF): 52 % (Mild global hypokinesia)
• Left Ventricular Internal Diameter (LVIDd): 5.1 cm, LVIDs: 3.4 cm
• Interventricular Septum (IVS): 1.15 cm (Mild concentric LV hypertrophy)
• Grade-I Diastolic Dysfunction (E/A ratio < 0.8)
• No clot, vegetation or pericardial effusion.`,
        entities: [
          { id: 'e12', type: 'procedure', name: '2D Echocardiography', value: 'LVEF 52%', confidence: 0.99 },
          { id: 'e13', type: 'diagnosis', name: 'Concentric Left Ventricular Hypertrophy (LVH)', confidence: 0.96 },
          { id: 'e14', type: 'diagnosis', name: 'Grade-I LV Diastolic Dysfunction', confidence: 0.95 },
        ],
        abnormalCount: 2,
        drugInteractionWarnings: [],
        status: 'verified',
      };

      onAddDocument(newDoc);
      setSelectedDocId(newDoc.id);
    }, 1200);
  };

  const filteredDocs = documents.filter((d) => {
    if (filterType === 'all') return true;
    return d.type === filterType;
  });

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(99,102,241,0.12),rgba(255,255,255,0))] pointer-events-none" />

      {/* Top Header */}
      <header className="w-full px-6 py-4 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHistory}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            ←
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Step 3: Medical Document OCR & Chronological Timeline
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 text-[10px] font-mono border border-indigo-500/30">
                {documents.length} Physical Records Digitized
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Patient: <strong className="text-white">{patient.name}</strong> • AI OCR Entity Extraction & Anomaly Flagging
            </p>
          </div>
        </div>

        {/* Header Actions: Theme Toggle & Scan Record */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            onClick={handleSimulateNewScan}
            disabled={isScanning}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isScanning ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <UploadCloud className="w-4 h-4" />
                <span>Scan / Upload Physical Record</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 z-10">
        {/* Left Column: Chronological Medical Timeline (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-400" />
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                    Chronological Timeline (पूर्व इतिहास)
                  </h3>
                </div>
                <span className="text-[11px] text-slate-500">Date Ordered</span>
              </div>

              {/* Document Filter Chips */}
              <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 text-[11px]">
                {['all', 'prescription', 'lab_report', 'discharge_summary', 'imaging_scan'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterType(f)}
                    className={`px-2.5 py-1 rounded-lg capitalize font-semibold transition-all cursor-pointer ${
                      filterType === f
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                        : 'text-slate-400 hover:text-slate-200 bg-slate-950'
                    }`}
                  >
                    {f.replace('_', ' ')}
                  </button>
                ))}
              </div>

              {/* Timeline Items List */}
              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {filteredDocs.map((doc) => {
                  const isSelected = doc.id === selectedDocId;
                  return (
                    <button
                      key={doc.id}
                      onClick={() => {
                        setSelectedDocId(doc.id);
                        soundEngine.playClick();
                      }}
                      className={`w-full p-3.5 rounded-xl text-left border transition-all cursor-pointer relative group ${
                        isSelected
                          ? 'bg-indigo-950/40 border-indigo-400 shadow-md shadow-indigo-500/10'
                          : 'bg-slate-950 hover:bg-slate-800/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-indigo-300 border border-slate-700">
                          {doc.date}
                        </span>
                        {doc.abnormalCount > 0 && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            <span>{doc.abnormalCount} Abnormal</span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-xs text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                        {doc.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {doc.doctorName} • {doc.hospitalName}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Summary Pill */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Timeline Engine:</span>
              <span className="text-emerald-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                ABDM Verified
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: OCR Text & Extracted Clinical Entities (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              {/* Document Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2 mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
                    OCR Extracted & Structured Record ({activeDoc.id})
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">{activeDoc.title}</h3>
                  <p className="text-xs text-slate-400">
                    Source: {activeDoc.doctorName} ({activeDoc.hospitalName}) • Date: {activeDoc.date}
                  </p>
                </div>

                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 self-start">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>OCR Accuracy: 98.4%</span>
                </span>
              </div>

              {/* Drug Allergy / Interaction Alerts Banner */}
              {activeDoc.drugInteractionWarnings.length > 0 && (
                <div className="mb-4 p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block mb-0.5">CRITICAL SAFETY ALERT</span>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-rose-100">
                      {activeDoc.drugInteractionWarnings.map((warn, i) => (
                        <li key={i}>{warn}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Extracted Clinical Entities Grid */}
              <div className="mb-5">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Intelligently Extracted Medical Entities</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDoc.entities.map((entity) => (
                    <div
                      key={entity.id}
                      className={`p-3 rounded-xl border flex flex-col justify-between text-xs ${
                        entity.alertLevel === 'critical'
                          ? 'bg-rose-950/30 border-rose-500/50 text-rose-200'
                          : entity.alertLevel === 'caution'
                          ? 'bg-amber-950/30 border-amber-500/50 text-amber-200'
                          : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                          {entity.type.replace('_', ' ')}
                        </span>
                        {entity.isAbnormal && (
                          <span className="text-[10px] font-bold text-rose-400 font-mono">
                            Out of Range ⚠️
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-white text-xs mt-0.5">{entity.name}</div>

                      {entity.value && (
                        <div className="text-[11px] font-mono mt-1 text-slate-300">
                          Value: <strong className="text-cyan-400">{entity.value} {entity.unit}</strong>{' '}
                          {entity.referenceRange && `(Ref: ${entity.referenceRange})`}
                        </div>
                      )}

                      {entity.dosage && (
                        <div className="text-[11px] font-mono mt-1 text-slate-300">
                          Dosage: <strong className="text-emerald-400">{entity.dosage}</strong> • {entity.frequency}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Raw OCR Text Viewer */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <span className="text-[10px] font-mono text-slate-500 block mb-1">
                  Raw OCR Transcription Stream:
                </span>
                <pre className="text-slate-300 font-mono text-[11px] whitespace-pre-wrap leading-relaxed max-h-32 overflow-y-auto">
                  {activeDoc.ocrExtractedText}
                </pre>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={onBackToHistory}
                className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Back to History Intake
              </button>

              <button
                onClick={() => {
                  soundEngine.init();
                  soundEngine.playSuccess();
                  onProceedToDoctorSummary();
                }}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer transition-all hover:scale-105"
              >
                <span>Synthesize & View Physician-Ready EMR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-3 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl text-center text-xs text-slate-500 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-indigo-400" />
          <span>Multilingual Medical Document AI & Named Entity Recognition (NER) Active</span>
        </div>
        <div className="text-[11px] font-mono">
          FHIR DocumentReference Bridge: Connected
        </div>
      </footer>
    </div>
  );
};
