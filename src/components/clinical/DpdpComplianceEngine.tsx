import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, AlertCircle, RefreshCw, Key, FileCheck, Eye } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { PatientProfile } from '../../types';

interface DpdpComplianceEngineProps {
  isDark: boolean;
  patient: PatientProfile;
}

export const DpdpComplianceEngine: React.FC<DpdpComplianceEngineProps> = ({
  isDark,
  patient,
}) => {
  const [consentPurposes, setConsentPurposes] = useState({
    clinicalTriage: true,
    aiDiagnostics: true,
    abdmSync: true,
    anonymizedResearch: false,
  });

  const [revoked, setRevoked] = useState<boolean>(false);
  const [auditHash, setAuditHash] = useState<string>('e89b72a10c93f412d91c784401bbfa9231');

  const handleToggle = (key: keyof typeof consentPurposes) => {
    soundEngine.playClick();
    setConsentPurposes((prev) => ({ ...prev, [key]: !prev[key] }));
    // Regenerate mock SHA-256 hash
    setAuditHash(Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
  };

  const handleRevokeAll = () => {
    soundEngine.playAlert();
    setRevoked(true);
    setConsentPurposes({ clinicalTriage: false, aiDiagnostics: false, abdmSync: false, anonymizedResearch: false });
  };

  const handleRestore = () => {
    soundEngine.playSuccess();
    setRevoked(false);
    setConsentPurposes({ clinicalTriage: true, aiDiagnostics: true, abdmSync: true, anonymizedResearch: false });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Granular Consent Controls */}
      <div className={`lg:col-span-6 p-6 rounded-3xl border shadow-xl space-y-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-violet-400" />
            <h3 className="text-sm font-black uppercase tracking-wider">
              Digital Personal Data Protection (DPDP) Act 2023
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-violet-400">
            Section 6 Consent
          </span>
        </div>

        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Granular purpose-limitation consent controls with cryptographic data governance:
        </p>

        <div className="space-y-3 pt-1">
          {[
            {
              key: 'clinicalTriage' as const,
              title: '1. Primary Clinical Triage & Vital Screening',
              desc: 'Processes vital signs & symptom descriptions to calculate clinical urgency.',
            },
            {
              key: 'aiDiagnostics' as const,
              title: '2. AI Diagnostic Reasoning & OCR Parsing',
              desc: 'Processes medical prescriptions and laboratory values via vision models.',
            },
            {
              key: 'abdmSync' as const,
              title: '3. ABDM Health Information Exchange (HIE)',
              desc: 'Synchronizes generated FHIR consultation records with the national health grid.',
            },
            {
              key: 'anonymizedResearch' as const,
              title: '4. Anonymized Public Health Epidemiological Research',
              desc: 'Shares completely de-identified statistical metrics for disease surveillance.',
            },
          ].map((item) => (
            <div
              key={item.key}
              className={`p-3.5 rounded-2xl border flex items-start justify-between gap-3 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <strong className="text-xs text-slate-100 block">{item.title}</strong>
                <p className={`text-[11px] mt-0.5 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {item.desc}
                </p>
              </div>
              <input
                type="checkbox"
                checked={consentPurposes[item.key]}
                onChange={() => handleToggle(item.key)}
                className="w-5 h-5 accent-violet-500 rounded-lg cursor-pointer shrink-0 mt-0.5"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Cryptographic Certificate & Erasure Action */}
      <div className={`lg:col-span-6 p-6 rounded-3xl border shadow-xl space-y-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Verifiable DPDP Cryptographic Certificate</span>
          </h3>
          <span className="text-xs font-mono font-bold text-emerald-400">Status: Signed</span>
        </div>

        <div className={`p-4 rounded-2xl border font-mono space-y-2.5 text-xs ${
          isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">Consent Artifact ID:</span>
            <span className="font-bold text-violet-400">DPDP-2026-PAT-90821-V4</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">Data Principal:</span>
            <span className="font-bold text-slate-200">{patient.name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">Data Fiduciary:</span>
            <span className="font-bold text-slate-200">Arogya AI Kiosk Node Bihar-01</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">SHA-256 Signature:</span>
            <span className="font-bold text-emerald-400 text-[10px] truncate max-w-[200px]">
              {auditHash}...
            </span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-slate-500">Right to Erasure / Revocation:</span>
            {revoked ? (
              <button
                type="button"
                onClick={handleRestore}
                className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-bold text-xs cursor-pointer"
              >
                Restore Consent
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRevokeAll}
                className="px-3 py-1 rounded-xl bg-rose-600 text-white font-bold text-xs cursor-pointer"
              >
                Revoke All Consent
              </button>
            )}
          </div>
        </div>

        {revoked && (
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Consent revoked. Telemetry & AI Diagnostic access frozen under DPDP Section 6(4).</span>
          </div>
        )}
      </div>
    </div>
  );
};
