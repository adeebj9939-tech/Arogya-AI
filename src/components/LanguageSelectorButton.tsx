import React from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { soundEngine } from '../audio/soundEngine';

interface LanguageSelectorButtonProps {
  className?: string;
  variant?: 'header' | 'hero' | 'compact';
}

export const LanguageSelectorButton: React.FC<LanguageSelectorButtonProps> = ({
  className = '',
  variant = 'header',
}) => {
  const { isDark } = useTheme();
  const { currentLanguageInfo, openLanguageModal, language } = useLanguage();

  const handleClick = () => {
    soundEngine.init();
    soundEngine.playClick();
    openLanguageModal();
  };

  const isRegional = ['bho', 'mai', 'mag', 'ang', 'baj', 'ur'].includes(language);

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleClick}
        title="भाषा बदलें (Change Language)"
        className={`p-2 rounded-xl border flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95 ${
          isDark
            ? 'bg-slate-900 border-cyan-500/30 hover:border-cyan-400 text-cyan-300'
            : 'bg-white border-sky-200 hover:border-sky-400 text-sky-700 shadow-xs'
        } ${className}`}
      >
        <Globe className="w-4 h-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title="भाषा चुनें / बदलें (Select Platform Language - 18 Languages Available)"
      className={`px-3 py-1.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-sm hover:scale-[1.02] active:scale-[0.98] ${
        isDark
          ? isRegional
            ? 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-amber-500/40 hover:border-amber-400 text-amber-200 shadow-amber-950/20'
            : 'bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border-cyan-500/40 hover:border-cyan-400 text-cyan-200 shadow-cyan-950/20'
          : isRegional
          ? 'bg-amber-50/80 hover:bg-amber-100/80 border-amber-300 text-amber-900 shadow-amber-100'
          : 'bg-white hover:bg-sky-50/80 border-sky-300 text-slate-800 shadow-sky-100'
      } ${className}`}
    >
      <div
        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shadow-xs ${
          isRegional
            ? 'bg-gradient-to-tr from-amber-500 to-orange-400 text-slate-950'
            : 'bg-gradient-to-tr from-cyan-500 to-sky-400 text-slate-950'
        }`}
      >
        <Globe className="w-3.5 h-3.5" />
      </div>

      <div className="text-left">
        <span className="text-[11px] font-black block leading-tight truncate max-w-[110px] sm:max-w-[140px]">
          {currentLanguageInfo.nativeName}
        </span>
        <span className={`text-[9px] font-semibold block leading-tight ${
          isRegional
            ? isDark ? 'text-amber-400/90' : 'text-amber-700'
            : isDark ? 'text-cyan-400/90' : 'text-sky-600'
        }`}>
          {isRegional ? 'क्षेत्रीय बोली' : 'भाषा (Language)'}
        </span>
      </div>

      <ChevronDown className="w-3.5 h-3.5 opacity-70 ml-0.5" />
    </button>
  );
};
