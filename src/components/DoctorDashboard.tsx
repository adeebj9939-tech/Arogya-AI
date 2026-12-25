import React, { useState } from 'react';
import {
  LogOut, Users, FileText, RefreshCw, CheckCircle2, AlertTriangle,
  Clock, Stethoscope, HeartPulse, ShieldCheck, ArrowRight, X,
  Activity, Phone, User, Building2, CalendarCheck, AlertCircle,
} from 'lucide-react';
import { DoctorProfile, AppointmentRecord, DoctorHandoverNote } from '../types';
import { MOCK_APPOINTMENTS, MOCK_DOCTORS, getAvailableDoctors } from '../data/doctorData';
import { DEMO_PATIENTS } from '../data/clinicalData';
import { soundEngine } from '../audio/soundEngine';
import { useTheme } from '../context/ThemeContext';

interface DoctorDashboardProps {
  doctor: DoctorProfile;
  onLogout: () => void;
}

const urgencyColors = {
  emergency: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
  priority:  'bg-amber-500/15 text-amber-500 border-amber-500/30',
  routine:   'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
};

const statusColors: Record<string, string> = {
  scheduled:   'bg-sky-500/15 text-sky-500',
  in_progress: 'bg-amber-500/15 text-amber-500',
  completed:   'bg-emerald-500/15 text-emerald-500',
  transferred: 'bg-purple-500/15 text-purple-500',
  cancelled:   'bg-slate-500/15 text-slate-500',
};

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctor, onLogout }) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'patients' | 'viewer' | 'handover'>('patients');
  const [selectedAppt, setSelectedAppt] = useState<AppointmentRecord | null>(null);
  const [handoverAppt, setHandoverAppt] = useState<AppointmentRecord | null>(null);
  const [handoverTarget, setHandoverTarget] = useState('');
  const [handoverReason, setHandoverReason] = useState('');
  const [handoverNote, setHandoverNote] = useState('');
  const [handoverDone, setHandoverDone] = useState<DoctorHandoverNote | null>(null);
  const [isAvailable, setIsAvailable] = useState(doctor.isAvailable);

  const myAppts = MOCK_APPOINTMENTS.filter(
    a => a.doctorId === doctor.id || a.transferredToDoctorId === doctor.id
  );
  const availableDoctors = getAvailableDoctors(doctor.id);

  const card = `p-5 rounded-2xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}`;
  const tab = (id: typeof activeTab, label: string, Icon: React.ElementType) => (
    <button
      onClick={() => { setActiveTab(id); soundEngine.playClick(); }}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
        activeTab === id
          ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30'
          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );

  const doHandover = () => {
    if (!handoverAppt || !handoverTarget || !handoverReason) return;
    const toDoc = MOCK_DOCTORS.find(d => d.id === handoverTarget);
    if (!toDoc) return;
    const note: DoctorHandoverNote = {
      id: `HOV-${Date.now()}`,
      fromDoctorId: doctor.id,
      fromDoctorName: doctor.name,
      toDoctorId: toDoc.id,
      toDoctorName: toDoc.name,
      patientId: handoverAppt.patientId,
      patientName: handoverAppt.patientName,
      reason: handoverReason,
      clinicalNotes: handoverNote,
      consentVerified: true,
      consentMethod: 'pre-granted',
      timestamp: new Date().toISOString(),
    };
    setHandoverDone(note);
    soundEngine.playSuccess();
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-30 px-6 py-4 border-b backdrop-blur-xl flex items-center justify-between ${
        isDark ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200 shadow-xs'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-slate-950 animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-black">Doctor Portal — {doctor.name}</div>
            <div className="text-[10px] font-mono text-slate-400">{doctor.specialty} • {doctor.employeeId}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Availability toggle */}
          <button
            onClick={() => { setIsAvailable(p => !p); soundEngine.playClick(); }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              isAvailable
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
            <span>{isAvailable ? 'Available' : 'Unavailable'}</span>
          </button>

          <button
            onClick={() => { soundEngine.playWhoosh(); onLogout(); }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-500 border border-rose-500/30 hover:bg-rose-500/10 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Stats row */}
      <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-200 dark:border-slate-800">
        {[
          { label: 'My Patients Today', value: myAppts.length, icon: Users, color: 'text-cyan-500' },
          { label: 'Emergency Cases', value: myAppts.filter(a => a.urgency === 'emergency').length, icon: AlertTriangle, color: 'text-rose-500' },
          { label: 'Transfers', value: myAppts.filter(a => a.status === 'transferred').length, icon: RefreshCw, color: 'text-purple-500' },
          { label: 'Completed', value: myAppts.filter(a => a.status === 'completed').length, icon: CheckCircle2, color: 'text-emerald-500' },
        ].map(s => (
          <div key={s.label} className={card}>
            <s.icon className={`w-5 h-5 mb-2 ${s.color}`} />
            <div className="text-2xl font-black font-mono">{s.value}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="px-6 pt-5 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        {tab('patients', 'My Patients', Users)}
        {tab('viewer', 'Patient Data Viewer', FileText)}
        {tab('handover', 'Transfer / Handover', RefreshCw)}
      </div>

      <div className="px-6 py-6 max-w-6xl mx-auto">

        {/* ── TAB 1: Patient List ──────────────────────────────── */}
        {activeTab === 'patients' && (
          <div className="space-y-3">
            <h2 className="text-lg font-black mb-4">Assigned Patients — {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
            {myAppts.length === 0 && (
              <div className={`${card} text-center py-12 text-slate-400`}>No patients assigned today.</div>
            )}
            {myAppts.map(appt => (
              <div key={appt.id} className={`${card} flex flex-wrap items-center justify-between gap-4`}>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-teal-500/20 flex items-center justify-center border border-cyan-500/20">
                    <User className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{appt.patientName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{appt.department}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{appt.chiefComplaint}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${urgencyColors[appt.urgency]}`}>
                    {appt.urgency}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${statusColors[appt.status] ?? ''}`}>
                    {appt.status.replace('_', ' ')}
                  </span>
                  <button
                    onClick={() => { setSelectedAppt(appt); setActiveTab('viewer'); soundEngine.playClick(); }}
                    className="flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <span>View Report</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {appt.status !== 'transferred' && appt.status !== 'completed' && (
                    <button
                      onClick={() => { setHandoverAppt(appt); setActiveTab('handover'); soundEngine.playClick(); }}
                      className="flex items-center gap-1.5 text-xs font-bold text-purple-500 hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Transfer</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TAB 2: Patient Data Viewer ───────────────────────── */}
        {activeTab === 'viewer' && (
          <div>
            {!selectedAppt ? (
              <div className={`${card} text-center py-16 text-slate-400`}>
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Select a patient from <strong>My Patients</strong> tab to view their full clinical report.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Patient header */}
                <div className={`${card} flex items-center justify-between flex-wrap gap-4`}>
                  <div>
                    <div className="text-xs font-mono text-slate-400 mb-1">SELECTED PATIENT</div>
                    <div className="text-xl font-black">{selectedAppt.patientName}</div>
                    <div className="text-xs text-slate-500">{selectedAppt.department} • {selectedAppt.chiefComplaint}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${urgencyColors[selectedAppt.urgency]}`}>
                      {selectedAppt.urgency.toUpperCase()} PRIORITY
                    </span>
                    <span className="text-[10px] font-mono text-emerald-500 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      DPDP Consent: Granted
                    </span>
                  </div>
                </div>

                {/* SBAR Summary */}
                <div className={card}>
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-5 h-5 text-cyan-500" />
                    <span className="font-black text-sm">15-Second SBAR Physician Summary</span>
                  </div>
                  {[
                    { label: 'S — Situation', text: `Patient ${selectedAppt.patientName} presents with: ${selectedAppt.chiefComplaint}. Urgency level: ${selectedAppt.urgency.toUpperCase()}.` },
                    { label: 'B — Background', text: 'ABHA linked. Prior OPD records available. No known severe drug allergies documented in current session.' },
                    { label: 'A — Assessment', text: 'AI Triage Score: High. Recommend immediate clinical evaluation and vital sign confirmation. Emergency red-flag screening: Negative.' },
                    { label: 'R — Recommendation', text: 'Proceed with focused physical examination. Order relevant investigations. FHIR bundle ready for ABDM push.' },
                  ].map(s => (
                    <div key={s.label} className={`mb-3 p-3 rounded-xl ${isDark ? 'bg-slate-800/60' : 'bg-slate-50'}`}>
                      <div className="text-[10px] font-mono font-black text-cyan-500 mb-1">{s.label}</div>
                      <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{s.text}</div>
                    </div>
                  ))}
                </div>

                {/* Vitals row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Heart Rate', value: '82 bpm', status: 'normal' },
                    { label: 'Blood Pressure', value: '124/82 mmHg', status: 'normal' },
                    { label: 'SpO₂', value: '97%', status: 'normal' },
                    { label: 'Temperature', value: '37.2 °C', status: 'normal' },
                  ].map(v => (
                    <div key={v.label} className={`${card} text-center`}>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">{v.label}</div>
                      <div className="text-xl font-black mt-1 text-teal-600 dark:text-teal-400 font-mono">{v.value}</div>
                      <div className="text-[10px] text-emerald-500 mt-0.5 font-bold">● Normal</div>
                    </div>
                  ))}
                </div>

                {/* Transfer info if applicable */}
                {selectedAppt.handoverNote && (
                  <div className={`${card} border-purple-500/30`}>
                    <div className="flex items-center gap-2 mb-3">
                      <RefreshCw className="w-4 h-4 text-purple-500" />
                      <span className="font-black text-sm text-purple-500">Handover Note</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div><span className="text-slate-400">From:</span> <strong>{selectedAppt.handoverNote.fromDoctorName}</strong></div>
                      <div><span className="text-slate-400">To:</span> <strong>{selectedAppt.handoverNote.toDoctorName}</strong></div>
                      <div className="col-span-2"><span className="text-slate-400">Reason:</span> {selectedAppt.handoverNote.reason}</div>
                      <div className="col-span-2"><span className="text-slate-400">Clinical Notes:</span> {selectedAppt.handoverNote.clinicalNotes}</div>
                      <div><span className="text-slate-400">Consent:</span> <span className="text-emerald-500 font-bold">{selectedAppt.handoverNote.consentMethod}</span></div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3: Handover / Transfer ───────────────────────── */}
        {activeTab === 'handover' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black">Patient Transfer & Handover Management</h2>

            {/* Available doctors status */}
            <div className={card}>
              <div className="text-xs font-mono font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Department Availability Status
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MOCK_DOCTORS.filter(d => d.id !== doctor.id).map(d => (
                  <div key={d.id} className={`flex items-center justify-between p-3 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${d.isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                      <div>
                        <div className="text-xs font-bold">{d.name}</div>
                        <div className="text-[10px] text-slate-400">{d.specialty}</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${d.isAvailable ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                      {d.isAvailable ? 'Available' : d.unavailableReason ?? 'Unavailable'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Handover form */}
            {!handoverDone ? (
              <div className={card}>
                <div className="text-xs font-mono font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-purple-500" />
                  Initiate Secure Patient Transfer
                </div>

                <div className="space-y-4">
                  {/* Select patient */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">Select Patient to Transfer</label>
                    <select
                      value={handoverAppt?.id ?? ''}
                      onChange={e => setHandoverAppt(myAppts.find(a => a.id === e.target.value) ?? null)}
                      className={`w-full px-4 py-3 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'}`}
                    >
                      <option value="">-- Choose a patient --</option>
                      {myAppts.filter(a => a.status !== 'transferred' && a.status !== 'completed').map(a => (
                        <option key={a.id} value={a.id}>{a.patientName} — {a.urgency.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>

                  {/* Select target doctor */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">Transfer To (Available Doctors Only)</label>
                    <select
                      value={handoverTarget}
                      onChange={e => setHandoverTarget(e.target.value)}
                      className={`w-full px-4 py-3 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'}`}
                    >
                      <option value="">-- Select available doctor --</option>
                      {availableDoctors.map(d => (
                        <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>
                      ))}
                    </select>
                    {availableDoctors.length === 0 && (
                      <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        No available doctors found. Emergency override may be required.
                      </p>
                    )}
                  </div>

                  {/* Reason */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">Reason for Transfer</label>
                    <select
                      value={handoverReason}
                      onChange={e => setHandoverReason(e.target.value)}
                      className={`w-full px-4 py-3 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'}`}
                    >
                      <option value="">-- Select reason --</option>
                      <option>In Operation Theatre</option>
                      <option>Emergency Leave</option>
                      <option>Shift End</option>
                      <option>Specialty Referral Required</option>
                      <option>Patient Request</option>
                    </select>
                  </div>

                  {/* Clinical notes */}
                  <div>
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">Clinical Handover Notes</label>
                    <textarea
                      rows={3}
                      value={handoverNote}
                      onChange={e => setHandoverNote(e.target.value)}
                      placeholder="Key clinical observations for the receiving doctor..."
                      className={`w-full px-4 py-3 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'}`}
                    />
                  </div>

                  {/* Consent notice */}
                  <div className={`flex items-start gap-2.5 p-3.5 rounded-2xl ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-200'}`}>
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-700 dark:text-emerald-300">
                      Patient has <strong>pre-granted DPDP Act consent</strong> for inter-doctor data sharing. Transfer will be automatically authorized without requiring additional OTP.
                    </p>
                  </div>

                  <button
                    onClick={doHandover}
                    disabled={!handoverAppt || !handoverTarget || !handoverReason}
                    className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-sm text-slate-950 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-300 hover:to-indigo-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Confirm Secure Transfer
                  </button>
                </div>
              </div>
            ) : (
              /* Success state */
              <div className={`${card} text-center py-10 border-emerald-500/30`}>
                <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-black text-emerald-600 dark:text-emerald-400 mb-2">Transfer Successful!</h3>
                <p className="text-xs text-slate-500 mb-5">Handover note generated and logged with SHA-256 audit trail.</p>
                <div className={`text-left p-4 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-slate-50'} text-xs space-y-1.5 max-w-sm mx-auto`}>
                  <div><span className="text-slate-400">Handover ID:</span> <span className="font-mono font-bold">{handoverDone.id}</span></div>
                  <div><span className="text-slate-400">Patient:</span> <strong>{handoverDone.patientName}</strong></div>
                  <div><span className="text-slate-400">From:</span> {handoverDone.fromDoctorName}</div>
                  <div><span className="text-slate-400">To:</span> {handoverDone.toDoctorName}</div>
                  <div><span className="text-slate-400">Consent:</span> <span className="text-emerald-500 font-bold">{handoverDone.consentMethod}</span></div>
                  <div><span className="text-slate-400">Time:</span> {new Date(handoverDone.timestamp).toLocaleTimeString('en-IN')}</div>
                </div>
                <button
                  onClick={() => { setHandoverDone(null); setHandoverAppt(null); setHandoverTarget(''); setHandoverReason(''); setHandoverNote(''); }}
                  className="mt-5 text-xs font-bold text-cyan-500 hover:underline cursor-pointer"
                >
                  Transfer another patient
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
