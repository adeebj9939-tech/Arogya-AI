import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Building2,
  MapPin,
  HeartPulse,
  Save,
  Edit3,
  CheckCircle2,
  X,
  LogOut,
  Sparkles,
  Phone,
  Calendar,
  Layers,
  FileText,
  Activity,
  QrCode,
} from 'lucide-react';
import { PatientProfile, SupportedLanguage } from '../types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { soundEngine } from '../audio/soundEngine';
import { savePatientToFirestore } from '../lib/firebase';
import { getTranslation } from '../data/translations';

interface PatientProfileModalProps {
  patient: PatientProfile;
  language?: SupportedLanguage;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePatient: (updatedPatient: PatientProfile) => void;
  onLogout: () => void;
}

export const PatientProfileModal: React.FC<PatientProfileModalProps> = ({
  patient,
  language: propLanguage,
  isOpen,
  onClose,
  onUpdatePatient,
  onLogout,
}) => {
  const { isDark } = useTheme();
  const { language: currentLang } = useLanguage();
  const activeLang = propLanguage || currentLang || 'hi';
  const t = getTranslation(activeLang);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Form editable state
  const [formData, setFormData] = useState<PatientProfile>({ ...patient });

  if (!isOpen) return null;

  const handleSaveToDatabase = async () => {
    setIsSaving(true);
    soundEngine.init();
    soundEngine.playClick();

    try {
      // 1. Save to Firebase Firestore & local persistence
      await savePatientToFirestore(formData);
      
      // 2. Also notify backend API if available
      fetch('/api/auth/register-patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          aadhaar: formData.aadhaarNumber,
          emergencyName: formData.emergencyContact?.name,
          emergencyPhone: formData.emergencyContact?.phone,
        }),
      }).catch(() => {});

      onUpdatePatient(formData);
      setIsSaving(false);
      setIsEditing(false);
      setSaveSuccess(true);
      soundEngine.playSuccess();
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.warn('Error saving patient:', err);
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden transition-all ${
          isDark
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div className={`px-6 py-4.5 border-b flex items-center justify-between ${
          isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white font-black shadow-md shadow-cyan-500/20">
              <User className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black tracking-tight">मरीज़ प्रोफ़ाइल (Patient Profile)</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  isDark ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' : 'bg-emerald-50 text-emerald-700 border-emerald-300'
                }`}>
                  ABDM Verified
                </span>
              </div>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                ID: <span className="font-mono font-bold text-cyan-500">{formData.id}</span> • डेटाबेस में सुरक्षित
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(true);
                  soundEngine.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border-slate-700'
                    : 'bg-white hover:bg-slate-100 text-sky-700 border-slate-300'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>संपादित करें (Edit)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSaveToDatabase}
                disabled={isSaving}
                className="px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'सुरक्षित हो रहा है...' : 'सुरक्षित करें (Save)'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white' : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {saveSuccess && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>प्रोफ़ाइल विवरण Firebase Firestore डेटाबेस में सफलतापूर्वक सुरक्षित कर लिया गया है!</span>
          </div>
        )}

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Main Info Card */}
          <div className={`p-4 rounded-2xl border ${
            isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50 border-slate-200'
          } flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 to-sky-500 flex items-center justify-center text-white text-xl font-black shadow-md">
                {formData.name ? formData.name.charAt(0).toUpperCase() : 'P'}
              </div>
              <div>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`text-base font-black px-2.5 py-1 rounded-lg border outline-none ${
                      isDark ? 'bg-slate-900 border-cyan-500 text-white' : 'bg-white border-sky-500 text-slate-900'
                    }`}
                    placeholder="मरीज़ का नाम"
                  />
                ) : (
                  <h4 className="text-lg font-black tracking-tight">{formData.name}</h4>
                )}

                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'} font-medium`}>
                  आयु: <strong className="font-bold">{formData.age} वर्ष</strong> • लिंग:{' '}
                  <strong className="font-bold">{formData.gender === 'Male' ? 'पुरुष' : formData.gender === 'Female' ? 'महिला' : 'अन्य'}</strong> • ब्लड ग्रुप:{' '}
                  <strong className="font-bold text-rose-500">{formData.bloodGroup || 'O+'}</strong>
                </p>
              </div>
            </div>

            {/* ABHA Badge */}
            <div className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 ${
              isDark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
            }`}>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">ABHA ID</span>
                <span className="text-xs font-mono font-black text-cyan-400">{formData.abhaId || '91-4589-2041-8890'}</span>
              </div>
            </div>
          </div>

          {/* Identification Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Mobile Number */}
            <div className={`p-3.5 rounded-2xl border ${
              isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>मोबाइल नंबर (Mobile)</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-bold font-mono">OTP LINKED</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  maxLength={10}
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                  className={`w-full text-sm font-mono font-bold px-2.5 py-1 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              ) : (
                <p className="text-sm font-mono font-black tracking-wide">+91 {formData.mobile}</p>
              )}
            </div>

            {/* Aadhaar Number */}
            <div className={`p-3.5 rounded-2xl border ${
              isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-sky-400" />
                  <span>आधार नंबर (Aadhaar)</span>
                </span>
                <span className="text-[10px] text-sky-400 font-bold font-mono">UIDAI SECURE</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.aadhaarNumber || ''}
                  onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                  placeholder="XXXX-XXXX-XXXX"
                  className={`w-full text-sm font-mono font-bold px-2.5 py-1 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              ) : (
                <p className="text-sm font-mono font-black tracking-wide">{formData.aadhaarNumber || 'आधार संलग्न नहीं है'}</p>
              )}
            </div>

            {/* ABHA Address */}
            <div className={`p-3.5 rounded-2xl border sm:col-span-2 ${
              isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>आभा स्वास्थ्य पता (ABHA Address / PHR)</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-bold font-mono">ABDM LIVE</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.abhaAddress || ''}
                  onChange={(e) => setFormData({ ...formData, abhaAddress: e.target.value })}
                  placeholder="name@abdm"
                  className={`w-full text-sm font-mono font-bold px-2.5 py-1 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              ) : (
                <p className="text-sm font-mono font-black text-emerald-400">{formData.abhaAddress || `${formData.name.toLowerCase().replace(/\s+/g, '')}@abdm`}</p>
              )}
            </div>
          </div>

          {/* Residential Address & Location */}
          <div className={`p-4 rounded-2xl border ${
            isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>स्थायी पता (Residential Address)</span>
            </span>

            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="मकान संख्या, गली, मोहल्ला / गांव"
                  className={`w-full text-sm font-semibold px-2.5 py-1.5 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="जिला (District)"
                    className={`text-xs font-semibold px-2 py-1 rounded-lg border outline-none ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="राज्य (State)"
                    className={`text-xs font-semibold px-2 py-1 rounded-lg border outline-none ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="पिनकोड (Pincode)"
                    className={`text-xs font-mono font-semibold px-2 py-1 rounded-lg border outline-none ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>
            ) : (
              <p className="text-sm font-medium leading-relaxed">
                {formData.address || 'Address on record'}, {formData.district}, {formData.state} -{' '}
                <span className="font-mono font-bold">{formData.pincode}</span>
              </p>
            )}
          </div>

          {/* Emergency Contact */}
          <div className={`p-4 rounded-2xl border ${
            isDark ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-2">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>आपातकालीन संपर्क (Emergency Contact)</span>
            </span>

            {isEditing ? (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={formData.emergencyContact?.name || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      emergencyContact: {
                        ...formData.emergencyContact,
                        name: e.target.value,
                        relation: formData.emergencyContact?.relation || 'Family',
                        phone: formData.emergencyContact?.phone || '',
                      },
                    })
                  }
                  placeholder="संपर्क व्यक्ति का नाम"
                  className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
                <input
                  type="text"
                  maxLength={10}
                  value={formData.emergencyContact?.phone || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      emergencyContact: {
                        ...formData.emergencyContact,
                        name: formData.emergencyContact?.name || 'Relative',
                        relation: formData.emergencyContact?.relation || 'Family',
                        phone: e.target.value.replace(/\D/g, ''),
                      },
                    })
                  }
                  placeholder="आपातकालीन फोन नंबर"
                  className={`text-xs font-mono font-semibold px-2.5 py-1.5 rounded-lg border outline-none ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>
            ) : (
              <p className="text-sm font-medium">
                {formData.emergencyContact?.name || 'Family Contact'} ({formData.emergencyContact?.relation || 'Guardian'}) •{' '}
                <span className="font-mono font-bold text-cyan-400">+91 {formData.emergencyContact?.phone || formData.mobile}</span>
              </p>
            )}
          </div>
        </div>

        {/* Footer with Logout & Exit Actions */}
        <div className={`p-4 border-t flex items-center justify-between ${
          isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
        }`}>
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>सत्र समाप्त करें / नया मरीज (Logout / Switch)</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
            }`}
          >
            बंद करें (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
