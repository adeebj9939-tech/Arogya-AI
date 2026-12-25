import React, { useState } from 'react';
import { GitCommit, Filter, Plus, Calendar, Hospital, Stethoscope, Activity, FileText, ChevronDown, ChevronUp, X, CheckCircle } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { PatientProfile } from '../../types';

interface ClinicalTimelineEngineProps {
  isDark: boolean;
  patient: PatientProfile;
}

export const ClinicalTimelineEngine: React.FC<ClinicalTimelineEngineProps> = ({
  isDark,
  patient,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedNodeIndex, setExpandedNodeIndex] = useState<number | null>(0);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Consultation',
    facility: 'AIIMS Patna',
    date: new Date().toISOString().split('T')[0],
    desc: '',
  });

  const [milestones, setMilestones] = useState([
    {
      id: 'm1',
      date: '22 Aug 2026 (Today • 08:30 AM)',
      category: 'Emergency Triage',
      title: 'Arogya AI Kiosk Acute Intake Session',
      facility: 'District Hospital Patna - Kiosk Node 01',
      desc: 'Patient self-checked in with acute crushing retrosternal chest pain (VAS 8/10). Level 1 Red-Flag protocol activated.',
      tagColor: 'bg-rose-500 text-white',
      vitals: 'BP 154/98 mmHg, HR 112 bpm, SpO2 91%',
      doctor: 'Dr. S. K. Verma (Emergency Incharge)',
      prescriptions: ['Tab. Sorbitrate 5mg Sublingual SOS', 'Chewable Aspirin 300mg', 'Stat 12-Lead ECG'],
    },
    {
      id: 'm2',
      date: '14 May 2026',
      category: 'Diagnostic Lab',
      title: 'Comprehensive Lipid Panel & HbA1c Glycemic Screen',
      facility: 'Thyrocare ABDM Diagnostic Centre, Patna',
      desc: 'HbA1c reported at 7.6% (Uncontrolled). Fasting plasma glucose 142 mg/dL. Total Cholesterol 236 mg/dL.',
      tagColor: 'bg-amber-500 text-slate-950',
      vitals: 'Fasting Glucose 142 mg/dL, HbA1c 7.6%',
      doctor: 'Dr. P. Sen (Pathologist)',
      prescriptions: ['Advised oral antidiabetic titration and statin therapy'],
    },
    {
      id: 'm3',
      date: '02 Feb 2026',
      category: 'Cardiology OPD',
      title: 'Hypertension Follow-Up & ECG Review',
      facility: 'AIIMS Patna - Cardiology Dept.',
      desc: 'Sinus rhythm confirmed on 12-lead ECG. Telmisartan dose titrated from 20mg to 40mg OD.',
      tagColor: 'bg-sky-500 text-white',
      vitals: 'BP 148/92 mmHg, HR 78 bpm, SpO2 98%',
      doctor: 'Dr. Arvind Sharma (Interventional Cardiologist)',
      prescriptions: ['Tab. Telmisartan 40mg OD', 'Tab. Atorvastatin 20mg HS'],
    },
    {
      id: 'm4',
      date: '18 Nov 2025',
      category: 'General Medicine',
      title: 'Routine Health Check & ABHA Digital Linking',
      facility: 'Primary Health Centre (PHC) Kankarbagh',
      desc: 'ABHA ID successfully linked (91-4589-2041-8890) with verified DPDP digital consent.',
      tagColor: 'bg-emerald-500 text-slate-950',
      vitals: 'BP 138/86 mmHg, HR 74 bpm, Weight 76 kg',
      doctor: 'Dr. Meera Jha (Medical Officer)',
      prescriptions: ['Lifestyle modifications & low sodium diet'],
    },
  ]);

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title) return;
    soundEngine.playSuccess();

    const created = {
      id: `m-${Date.now()}`,
      date: `${newEvent.date} (Newly Logged)`,
      category: newEvent.category,
      title: newEvent.title,
      facility: newEvent.facility,
      desc: newEvent.desc || 'Clinical event recorded at kiosk terminal.',
      tagColor: 'bg-cyan-500 text-white',
      vitals: 'BP 154/98 mmHg (Current)',
      doctor: 'Attending Physician',
      prescriptions: ['Review scheduled'],
    };

    setMilestones([created, ...milestones]);
    setIsAddModalOpen(false);
    setNewEvent({ title: '', category: 'Consultation', facility: 'AIIMS Patna', date: new Date().toISOString().split('T')[0], desc: '' });
  };

  const filteredMilestones = milestones.filter((m) => {
    if (activeFilter === 'all') return true;
    return m.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Top Banner with Filter Chips & Add Event Button */}
      <div className={`p-5 rounded-3xl border shadow-xl flex flex-wrap items-center justify-between gap-4 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider">
              Longitudinal Patient Health Trajectory (Timeline)
            </h3>
            <span className="text-xs text-slate-400">
              Chronological medical history aggregated from ABDM Health Information Exchange (HIE)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Add Milestone Button */}
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add Clinical Event</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['all', 'emergency', 'diagnostic', 'cardiology', 'general'].map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => {
              setActiveFilter(filter);
              soundEngine.playClick();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
              activeFilter === filter
                ? 'bg-sky-600 text-white shadow-md'
                : isDark ? 'bg-slate-900 border border-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Timeline Stream */}
      <div className={`p-6 rounded-3xl border shadow-xl relative pl-6 sm:pl-8 border-l-4 border-sky-500/60 space-y-6 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        {filteredMilestones.map((milestone, idx) => {
          const isExpanded = expandedNodeIndex === idx;
          return (
            <div key={milestone.id} className="relative group">
              {/* Timeline Node Icon Circle */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-5 h-5 rounded-full bg-sky-500 border-4 border-slate-950 shadow-md shadow-sky-500/50 flex items-center justify-center" />

              <div className={`p-4 rounded-2xl border transition-all space-y-2 ${
                isDark ? 'bg-slate-950 border-slate-800 hover:border-sky-500/40' : 'bg-slate-50 border-slate-200 hover:border-sky-300'
              }`}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-sky-400">{milestone.date}</span>
                    <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded ${milestone.tagColor}`}>
                      {milestone.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setExpandedNodeIndex(isExpanded ? null : idx);
                      soundEngine.playClick();
                    }}
                    className="text-xs text-sky-400 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Collapse' : 'View Details'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <h4 className="text-sm font-black text-slate-100">{milestone.title}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Hospital className="w-3.5 h-3.5" />
                  <span>{milestone.facility}</span>
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {milestone.desc}
                </p>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs animate-in fade-in">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">RECORDED VITALS & DOCTOR:</span>
                      <strong className="text-slate-200 block">{milestone.vitals}</strong>
                      <span className="text-slate-400 block">{milestone.doctor}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 block">PRESCRIBED MEDICATIONS:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-sky-300 text-[11px]">
                        {milestone.prescriptions?.map((p, i) => <li key={i}>{p}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Milestone Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className={`w-full max-w-md p-6 rounded-3xl border shadow-2xl space-y-4 ${
            isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
          }`}>
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black">Add Clinical Milestone</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMilestone} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Clinical Event Title:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cardiology OPD Follow-Up"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-700 text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Category:</label>
                  <select
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-700 text-slate-100"
                  >
                    <option value="Consultation">Consultation</option>
                    <option value="Diagnostic Lab">Diagnostic Lab</option>
                    <option value="Emergency Triage">Emergency Triage</option>
                    <option value="Prescription">Prescription</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Date:</label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-700 text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Hospital / Facility:</label>
                <input
                  type="text"
                  value={newEvent.facility}
                  onChange={(e) => setNewEvent({ ...newEvent, facility: e.target.value })}
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-700 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Clinical Observations / Summary:</label>
                <textarea
                  rows={3}
                  value={newEvent.desc}
                  onChange={(e) => setNewEvent({ ...newEvent, desc: e.target.value })}
                  placeholder="Details of symptoms, findings or recommendations..."
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-700 text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
