import React from 'react';
import {
  Globe,
  CheckCircle2,
  X,
  Volume2,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { SUPPORTED_LANGUAGES } from '../data/clinicalData';
import { SupportedLanguage, LanguageInfo } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface LanguageSelectorModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
}) => {
  const { isDark } = useTheme();
  const {
    language,
    setLanguage,
    t,
    isLanguageModalOpen,
    closeLanguageModal,
  } = useLanguage();

  const isOpen = propIsOpen !== undefined ? propIsOpen : isLanguageModalOpen;
  const onClose = propOnClose || closeLanguageModal;

  if (!isOpen) return null;

  const biharCodes: SupportedLanguage[] = ['bho', 'mai', 'mag', 'ang', 'baj', 'hi', 'ur'];
  const biharLangs = SUPPORTED_LANGUAGES.filter((l) => biharCodes.includes(l.code));
  const panIndiaLangs = SUPPORTED_LANGUAGES.filter((l) => !biharCodes.includes(l.code));

  const handleSelect = (langCode: SupportedLanguage) => {
    setLanguage(langCode);
    soundEngine.init();
    soundEngine.playSuccess();
    
    // Voice feedback in native accent/speech synthesis if available
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const selectedLang = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
        const welcomeTextMap: Record<string, string> = {
          hi: 'आरोग्य AI कियोस्क में आपका स्वागत है।',
          bho: 'आरोग्य AI कियोस्क में रउआ के स्वागत बा।',
          mai: 'आरोग्य AI कियोस्क में अपनेक स्वागत अछि।',
          mag: 'आरोग्य AI कियोस्क में तोहर स्वागत हौ।',
          ang: 'आरोग्य AI कियोस्क में अहाँ के स्वागत छै।',
          baj: 'आरोग्य AI कियोस्क में अपने के स्वागत बा।',
          ur: 'آروگیہ اے آئی کیوسک میں خوش آمدید۔',
          en: 'Welcome to Arogya AI Clinical Kiosk.',
          bn: 'আরোগ্য এআই কিয়স্কে আপনাকে স্বাগতম।',
          or: 'ଆରୋଗ୍ୟ ଏଆଇ କିଓସ୍କକୁ ଆପଣଙ୍କୁ ସ୍ୱାଗତ।',
          pa: 'ਅਰੋਗਿਆ ਏਆਈ ਕਿਓਸਕ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ।',
          mr: 'आरोग्य एआय किऑस्कमध्ये आपले स्वागत आहे.',
          gu: 'આરોગ્ય એઆઈ કિઓસ્કમાં આપનું સ્વાગત છે.',
          te: 'ఆరోగ్య ఏఐ కియోస్క్‌కి స్వాగతం.',
          ta: 'ஆரோக்கியா AI கியோஸ்க்கிற்கு வரவேற்கிறோம்.',
          kn: 'ಆರೋಗ್ಯ ಎಐ ಕಿಯೋಸ್ಕ್‌ಗೆ ಸುಸ್ವಾಗತ.',
          ml: 'ആരോഗ്യ AI കിയോസ്കിലേക്ക് സ്വാഗതം.',
          as: 'আৰোগ্য এআই কিয়স্কলৈ আপোনাক স্বাগতম।',
        };
        const text = welcomeTextMap[langCode] || welcomeTextMap.hi;
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = selectedLang?.voiceCode || 'hi-IN';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      }
    } catch {}

    setTimeout(() => {
      onClose();
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className={`w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
          isDark
            ? 'bg-slate-900/95 border-cyan-500/30 text-white shadow-cyan-950/50'
            : 'bg-white/95 border-slate-200 text-slate-900 shadow-xl'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`p-5 sm:p-6 border-b flex items-center justify-between ${
            isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-100 bg-slate-50/80'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <Globe className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black tracking-tight">
                  {t.selectLanguage || 'अपनी पसंदीदा भाषा चुनें (Select Language)'}
                </h3>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  18 Languages
                </span>
              </div>
              <p className={`text-xs sm:text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                पूरे प्लेटफॉर्म पर सभी सुविधाएं, ध्वनि निर्देश और डॉक्टर सारांश चुनी गई भाषा में बदल जाएंगे
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer hover:scale-105 active:scale-95 ${
              isDark
                ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-700 text-slate-300'
                : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Two Language Categories */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* SECTION 1: BIHAR REGIONAL LANGUAGES & DIALECTS */}
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className="text-sm sm:text-base font-bold tracking-tight text-amber-400">
                  {t.biharLanguages || 'बिहार की क्षेत्रीय भाषाएं एवं बोलियां (Bihar Regional)'}
                </h4>
              </div>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
              }`}>
                7 Regional Dialects
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {biharLangs.map((langItem) => {
                const isSelected = language === langItem.code;
                return (
                  <button
                    key={langItem.code}
                    type="button"
                    onClick={() => handleSelect(langItem.code)}
                    className={`relative text-left p-3.5 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                      isSelected
                        ? isDark
                          ? 'bg-gradient-to-r from-amber-950/60 via-amber-900/40 to-slate-900 border-amber-400 text-white shadow-lg shadow-amber-500/10 ring-2 ring-amber-400/30 scale-[1.02]'
                          : 'bg-amber-50/90 border-amber-500 text-amber-950 shadow-md ring-2 ring-amber-400/40 scale-[1.02]'
                        : isDark
                        ? 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:border-slate-600 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 font-black'
                            : isDark
                            ? 'bg-slate-700/80 text-slate-300 group-hover:bg-slate-700 group-hover:text-white'
                            : 'bg-slate-200 text-slate-700 group-hover:bg-amber-100 group-hover:text-amber-800'
                        }`}
                      >
                        {langItem.nativeName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">
                          {langItem.nativeName}
                        </div>
                        <div className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {langItem.name} • {langItem.code.toUpperCase()}
                        </div>
                      </div>
                    </div>

                    {isSelected ? (
                      <div className="flex items-center gap-1.5 text-amber-400">
                        <CheckCircle2 className="w-5 h-5 fill-amber-400 text-slate-950" />
                      </div>
                    ) : (
                      <Volume2 className="w-4 h-4 opacity-0 group-hover:opacity-60 transition-opacity text-slate-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: PAN-INDIA LANGUAGES */}
          <div>
            <div className="flex items-center justify-between mb-3.5 pt-2 border-t border-slate-800/40">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="text-sm sm:text-base font-bold tracking-tight text-cyan-400">
                  {t.panIndiaLanguages || 'अन्य भारतीय भाषाएं (Pan-India National Languages)'}
                </h4>
              </div>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
              }`}>
                11 National Languages
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {panIndiaLangs.map((langItem) => {
                const isSelected = language === langItem.code;
                return (
                  <button
                    key={langItem.code}
                    type="button"
                    onClick={() => handleSelect(langItem.code)}
                    className={`relative text-left p-3.5 rounded-2xl border transition-all cursor-pointer group flex items-center justify-between ${
                      isSelected
                        ? isDark
                          ? 'bg-gradient-to-r from-cyan-950/60 via-sky-900/40 to-slate-900 border-cyan-400 text-white shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-400/30 scale-[1.02]'
                          : 'bg-sky-50/90 border-sky-500 text-sky-950 shadow-md ring-2 ring-sky-400/40 scale-[1.02]'
                        : isDark
                        ? 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800 hover:border-slate-600 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                          isSelected
                            ? 'bg-cyan-400 text-slate-950 font-black'
                            : isDark
                            ? 'bg-slate-700/80 text-slate-300 group-hover:bg-slate-700 group-hover:text-white'
                            : 'bg-slate-200 text-slate-700 group-hover:bg-sky-100 group-hover:text-sky-800'
                        }`}
                      >
                        {langItem.nativeName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">
                          {langItem.nativeName}
                        </div>
                        <div className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {langItem.name} • {langItem.code.toUpperCase()}
                        </div>
                      </div>
                    </div>

                    {isSelected ? (
                      <div className="flex items-center gap-1.5 text-cyan-400">
                        <CheckCircle2 className="w-5 h-5 fill-cyan-400 text-slate-950" />
                      </div>
                    ) : (
                      <Volume2 className="w-4 h-4 opacity-0 group-hover:opacity-60 transition-opacity text-slate-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className={`p-4 sm:p-5 border-t flex items-center justify-between text-xs ${
            isDark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-slate-100 bg-slate-50 text-slate-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>लाइव 3D बहुभाषी इंजन सक्रिय (Live Multi-Lingual Sync Active)</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
              isDark
                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                : 'bg-sky-600 hover:bg-sky-500 text-white'
            }`}
          >
            {t.agreeContinue || 'चुनें और आगे बढ़ें (Confirm)'}
          </button>
        </div>
      </div>
    </div>
  );
};
