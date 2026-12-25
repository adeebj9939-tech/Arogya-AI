import React, { useState } from 'react';
import { Flower2, Sparkles, HeartPulse, ShieldCheck, Flame, Leaf, Pill, BookOpen, Sun, Moon } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface AyushDiagnosticEngineProps {
  isDark: boolean;
  patientName: string;
}

export const AyushDiagnosticEngine: React.FC<AyushDiagnosticEngineProps> = ({
  isDark,
  patientName,
}) => {
  const [activeSystem, setActiveSystem] = useState<'ayurveda' | 'yoga' | 'unani' | 'siddha' | 'homeopathy'>('ayurveda');
  const [viewMode, setViewMode] = useState<'simple' | 'clinical'>('simple');

  // Tridosha Prakriti Sliders (Vata, Pitta, Kapha)
  const [vata, setVata] = useState<number>(35);
  const [pitta, setPitta] = useState<number>(55);
  const [kapha, setKapha] = useState<number>(20);

  // Agni State
  const [selectedAgni, setSelectedAgni] = useState<string>('tikshnagni');

  const AGNI_TYPES = [
    { id: 'samagni', nameEn: 'Samagni (Balanced Fire)', nameHi: 'समाग्नि (संतुलित पाचन)', desc: 'Optimal digestion, balanced appetite, proper tissue metabolism.' },
    { id: 'tikshnagni', nameEn: 'Tikshnagni (Hyperactive / Acidic)', nameHi: 'तीक्ष्णाग्नि (अम्लपित्त / जलन)', desc: 'Excessive Pitta heat, acid reflux, burning retrosternal sensation, voracious appetite.' },
    { id: 'vishamagni', nameEn: 'Vishamagni (Irregular / Vata)', nameHi: 'विषमाग्नि (अनियमित पाचन)', desc: 'Fluctuating digestion, abdominal bloating, constipation, variable appetite.' },
    { id: 'mandagni', nameEn: 'Mandagni (Sluggish / Kapha)', nameHi: 'मन्दाग्नि (सुस्त पाचन / भारीपन)', desc: 'Slow digestion, heaviness in chest/stomach, mucus accumulation, sluggish metabolism.' },
  ];

  const totalDosha = vata + pitta + kapha || 1;
  const vataPct = Math.round((vata / totalDosha) * 100);
  const pittaPct = Math.round((pitta / totalDosha) * 100);
  const kaphaPct = Math.round((kapha / totalDosha) * 100);

  const dominantPrakriti = pittaPct >= vataPct && pittaPct >= kaphaPct
    ? 'Pitta-Dominant (पित्तज प्रकृति - उष्णता एवं अम्लपित्त प्रवणता)'
    : vataPct >= pittaPct && vataPct >= kaphaPct
    ? 'Vata-Dominant (वातज प्रकृति - गतिशीलता एवं वात प्रकोप)'
    : 'Kapha-Dominant (कफज प्रकृति - स्थैर्य एवं श्लेष्म वृद्धि)';

  return (
    <div className="space-y-6">
      {/* Top AYUSH Stream Selector Bar */}
      <div className={`p-4 rounded-3xl border shadow-xl flex flex-wrap items-center justify-between gap-3 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Flower2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider">
              National AYUSH Clinical Decision & Prakriti Engine
            </h3>
            <span className="text-xs text-slate-400">Integrated Traditional Medicine System (Ministry of AYUSH)</span>
          </div>
        </div>

        {/* Stream Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'ayurveda' as const, label: 'Ayurveda (आयुर्वेद)' },
            { id: 'yoga' as const, label: 'Yoga & Naturopathy (योग)' },
            { id: 'unani' as const, label: 'Unani (यूनानी)' },
            { id: 'siddha' as const, label: 'Siddha (सिद्ध)' },
            { id: 'homeopathy' as const, label: 'Homeopathy (होम्योपैथी)' },
          ].map((sys) => (
            <button
              key={sys.id}
              type="button"
              onClick={() => {
                setActiveSystem(sys.id);
                soundEngine.playClick();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSystem === sys.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 ring-2 ring-emerald-400'
                  : isDark ? 'bg-slate-800 text-slate-400 hover:text-slate-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sys.label}
            </button>
          ))}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('simple')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'simple' ? 'bg-emerald-500 text-slate-950 font-black' : 'text-slate-400'
            }`}
          >
            सरल व्याख्या (Patient)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('clinical')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'clinical' ? 'bg-emerald-500 text-slate-950 font-black' : 'text-slate-400'
            }`}
          >
            वैद्य क्लिनिकल (Doctor)
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tridosha Prakriti Analysis + Agni */}
        <div className={`lg:col-span-6 p-6 rounded-3xl border shadow-xl space-y-5 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between border-b pb-3">
            <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Tridosha Prakriti Assessment (दोष प्रकृति निर्धारण)</span>
            </h4>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Prakriti: Verified
            </span>
          </div>

          {/* Dominant Prakriti Summary Banner */}
          <div className={`p-4 rounded-2xl border ${
            isDark ? 'bg-slate-950 border-emerald-500/30' : 'bg-emerald-50/60 border-emerald-200'
          }`}>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block font-mono">
              Patient's Constitutional Bio-Type:
            </span>
            <strong className="text-sm font-black text-slate-100 block mt-0.5">{dominantPrakriti}</strong>
            <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {viewMode === 'simple'
                ? 'आपके शरीर में पित्त और वायु तत्व की अधिकता है, जिसके कारण सीने में जलन, गर्मी और रक्तचाप में वृद्धि की संभावना रहती है।'
                : 'Pitta-Vata dominance with Tikshnagni presentation leading to Hridgraha and arterial vascular tension.'}
            </p>
          </div>

          {/* 3 Interactive Dosha Sliders */}
          <div className="space-y-4">
            {/* Vata */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-sky-400 flex items-center gap-1">
                  <span>💨 Vata (वायु / गतिशीलता)</span>
                </span>
                <span className="font-mono">{vataPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={vata}
                onChange={(e) => setVata(Number(e.target.value))}
                className="w-full accent-sky-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Pitta */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-amber-400 flex items-center gap-1">
                  <span>🔥 Pitta (पित्त / चयापचय एवं ताप)</span>
                </span>
                <span className="font-mono">{pittaPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={pitta}
                onChange={(e) => setPitta(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Kapha */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-emerald-400 flex items-center gap-1">
                  <span>🌱 Kapha (कफ / स्थैर्य एवं पोषण)</span>
                </span>
                <span className="font-mono">{kaphaPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={kapha}
                onChange={(e) => setKapha(Number(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Agni Selector Grid */}
          <div className="pt-2">
            <span className="text-xs font-bold text-slate-400 block mb-2">
              Agni (Digestive & Metabolic Fire State):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AGNI_TYPES.map((agni) => (
                <button
                  key={agni.id}
                  type="button"
                  onClick={() => {
                    setSelectedAgni(agni.id);
                    soundEngine.playClick();
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedAgni === agni.id
                      ? isDark
                        ? 'bg-amber-950/60 border-amber-400 text-white ring-2 ring-amber-500/40'
                        : 'bg-amber-100 border-amber-500 text-amber-950 font-bold'
                      : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-400'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <strong className="text-xs block text-slate-200">{agni.nameHi}</strong>
                  <p className="text-[10px] text-slate-400 mt-1 leading-snug">{agni.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Ashtavidha Pariksha, Formulations, Pathya/Apathya */}
        <div className={`lg:col-span-6 p-6 rounded-3xl border shadow-xl space-y-5 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          {/* Classical Herbal Rx */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-2">
                <Pill className="w-4 h-4 text-emerald-400" />
                <span>Classical AYUSH Formulation Prescription</span>
              </h4>
              <span className="text-[10px] font-mono text-emerald-400">AYUSH Pharmacopoeia (API)</span>
            </div>

            <div className="space-y-2">
              {[
                {
                  name: 'Prabhakar Vati (प्रभाकर वटी)',
                  dose: '1 Tab BD with lukewarm water',
                  benefit: 'Cardiotonic & strengthens heart muscle function (हृदय बल्य)',
                  anupana: 'With Arjunarishta 15ml',
                },
                {
                  name: 'Arjunarishta (अर्जुणारिष्ट)',
                  dose: '15 ml with equal water post-meals',
                  benefit: 'Regulates coronary arterial circulation and blood pressure',
                  anupana: 'Equal quantity water',
                },
                {
                  name: 'Mukta Pishti (मुक्ता पिष्टी)',
                  dose: '125 mg OD morning',
                  benefit: 'Pacifies Pitta heat, lowers arterial pressure and palpitations',
                  anupana: 'With organic honey or milk',
                },
                {
                  name: 'Sarpagandha Ghan Vati (सर्पगंधा वटी)',
                  dose: '1 Tab HS (Bedtime)',
                  benefit: 'Effective hypotensive agent and induces calming sleep',
                  anupana: 'Warm water',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border flex items-center justify-between text-xs ${
                    isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <strong className="text-emerald-400 block">{item.name}</strong>
                    <span className="text-[10px] text-slate-400 block">{item.dose} • {item.anupana}</span>
                    <span className="text-[10px] text-slate-300 block mt-0.5">{item.benefit}</span>
                  </div>
                  <span className="text-[9px] px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold shrink-0">
                    Rx Prescribed
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pathya (Beneficial) vs Apathya (Detrimental) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 space-y-1.5">
              <strong className="text-xs font-bold block text-emerald-300">✅ Pathya (लाभकारी आहार/विहार):</strong>
              <ul className="text-[11px] space-y-1 list-disc pl-4 text-slate-300">
                <li>Arjuna bark tea (अर्जुन छाल का काढ़ा)</li>
                <li>Garlic & pomegranate juice (लहसुन, अनार रस)</li>
                <li>Anulom Vilom & Sheetali Pranayama</li>
                <li>Low-sodium light sattvic diet (मूँग दाल, लौकी)</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 space-y-1.5">
              <strong className="text-xs font-bold block text-rose-300">❌ Apathya (वर्जित आहार/विहार):</strong>
              <ul className="text-[11px] space-y-1 list-disc pl-4 text-slate-300">
                <li>Excessive chili & deep fried oily foods (तीखा, तला)</li>
                <li>Suppression of natural urges (वेगावरोध)</li>
                <li>Late-night heavy meals (रात्रि जागरण)</li>
                <li>Acute psychological anger/stress (क्रोध, तनाव)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
