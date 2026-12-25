import React, { useState } from 'react';
import { Network, QrCode, FileCode2, Copy, CheckCircle, ShieldCheck, Database, Check } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { PatientProfile } from '../../types';

interface AbdmFhirEngineProps {
  isDark: boolean;
  patient: PatientProfile;
}

export const AbdmFhirEngine: React.FC<AbdmFhirEngineProps> = ({
  isDark,
  patient,
}) => {
  const [copiedJson, setCopiedJson] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'resources' | 'json'>('resources');

  const fhirBundle = {
    resourceType: 'Bundle',
    id: `BUNDLE-${patient.id || 'PAT-90821'}-2026`,
    type: 'document',
    timestamp: new Date().toISOString(),
    entry: [
      {
        resource: {
          resourceType: 'Patient',
          id: patient.id || 'PAT-90821',
          identifier: [{ system: 'https://healthid.abdm.gov.in', value: patient.abhaId || '91-4589-2041-8890' }],
          name: [{ text: patient.name }],
          gender: patient.gender === 'Female' ? 'female' : 'male',
          birthDate: `${2026 - (patient.age || 52)}-01-01`,
        },
      },
      {
        resource: {
          resourceType: 'Encounter',
          id: 'ENC-2026-08',
          status: 'in-progress',
          class: { code: 'EMER', display: 'Emergency Kiosk Triage' },
          subject: { reference: `Patient/${patient.id || 'PAT-90821'}` },
        },
      },
      {
        resource: {
          resourceType: 'Condition',
          id: 'COND-I209',
          clinicalStatus: { text: 'Active' },
          verificationStatus: { text: 'Provisional' },
          code: { coding: [{ system: 'http://hl7.org/fhir/sid/icd-10', code: 'I20.9', display: 'Angina Pectoris, Unspecified' }] },
          subject: { reference: `Patient/${patient.id || 'PAT-90821'}` },
        },
      },
      {
        resource: {
          resourceType: 'Observation',
          id: 'OBS-VITALS-01',
          status: 'final',
          code: { coding: [{ system: 'http://loinc.org', code: '85354-9', display: 'Blood pressure panel' }] },
          valueQuantity: { value: 154, unit: 'mmHg' },
        },
      },
    ],
  };

  const handleCopyJson = () => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(JSON.stringify(fhirBundle, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: ABHA Credentials & Milestone Badges */}
      <div className={`lg:col-span-5 p-6 rounded-3xl border shadow-xl space-y-5 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-black uppercase tracking-wider">
              Ayushman Bharat Digital Mission (ABDM)
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-400">
            Gateway: Verified
          </span>
        </div>

        {/* Digital ABHA Card Representation */}
        <div className="p-5 rounded-3xl bg-gradient-to-tr from-blue-900 via-indigo-950 to-slate-900 border border-blue-500/40 shadow-xl space-y-3 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <QrCode className="w-6 h-6 text-sky-300" />
              <span className="text-xs font-black tracking-wider uppercase">ABHA Health Card</span>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500 text-slate-950">
              Active M3 Linked
            </span>
          </div>

          <div>
            <span className="text-xs text-sky-200 block">ABHA Number:</span>
            <strong className="text-lg font-mono tracking-wider">{patient.abhaId || '91-4589-2041-8890'}</strong>
          </div>

          <div className="flex justify-between text-xs pt-1 border-t border-white/10">
            <div>
              <span className="text-[10px] text-sky-200 block">PHR Address</span>
              <span className="font-mono font-bold">{patient.abhaAddress || 'rajesh.verma@abdm'}</span>
            </div>
            <div>
              <span className="text-[10px] text-sky-200 block">KYC Status</span>
              <span className="font-bold text-emerald-400">Aadhaar eKYC Verified</span>
            </div>
          </div>
        </div>

        {/* ABDM Milestones Grid */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-3 rounded-2xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
            <strong className="block font-mono text-sm">M1</strong>
            <span className="text-[10px]">ABHA Creation</span>
          </div>
          <div className="p-3 rounded-2xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
            <strong className="block font-mono text-sm">M2</strong>
            <span className="text-[10px]">HIP (Push Data)</span>
          </div>
          <div className="p-3 rounded-2xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
            <strong className="block font-mono text-sm">M3</strong>
            <span className="text-[10px]">HIU (View EHR)</span>
          </div>
        </div>
      </div>

      {/* Right: HL7 FHIR R4 Bundle Resource Viewer */}
      <div className={`lg:col-span-7 p-6 rounded-3xl border shadow-xl space-y-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
            <FileCode2 className="w-4 h-4 text-blue-400" />
            <span>Standard HL7 FHIR R4 Document Bundle</span>
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'resources' ? 'json' : 'resources')}
              className="px-2.5 py-1 rounded-xl text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 cursor-pointer"
            >
              {activeTab === 'resources' ? 'View Raw JSON' : 'View Resources'}
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
              title="Copy FHIR JSON"
            >
              {copiedJson ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {activeTab === 'resources' ? (
          <div className="space-y-2.5">
            {[
              { resource: 'Patient', id: patient.id, code: `Identifier: ABHA ${patient.abhaId || '91-4589-2041-8890'}`, status: 'Active' },
              { resource: 'Encounter', id: 'ENC-2026-08', code: 'Class: EMER (Emergency Kiosk Triage)', status: 'In-Progress' },
              { resource: 'Condition', id: 'COND-I209', code: 'Code: ICD-10 I20.9 (Angina Pectoris)', status: 'Provisional' },
              { resource: 'Observation', id: 'OBS-VITALS-01', code: 'LOINC: 85354-9 (BP 154/98 mmHg)', status: 'Final' },
              { resource: 'MedicationRequest', id: 'MED-TELMI40', code: 'RxNorm: Telmisartan 40mg Oral Tablet', status: 'Active' },
            ].map((fhirItem) => (
              <div
                key={fhirItem.id}
                className={`p-3 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                  isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px]">
                    {fhirItem.resource}
                  </span>
                  <span>{fhirItem.code}</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">{fhirItem.status}</span>
              </div>
            ))}
          </div>
        ) : (
          <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 max-h-72 overflow-y-auto leading-relaxed">
            {JSON.stringify(fhirBundle, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};
