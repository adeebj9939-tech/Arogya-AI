import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { soundEngine } from '../audio/soundEngine';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  variant?: 'pill' | 'compact' | 'floating';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = true,
  variant = 'pill',
}) => {
  const { theme, toggleTheme, isDark } = useTheme();

  const handleToggle = () => {
    try {
      soundEngine.playClick();
    } catch (e) {}
    toggleTheme();
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        id="theme-toggle-compact-btn"
        onClick={handleToggle}
        title={isDark ? 'Switch to White / Light Mode' : 'Switch to Dark Mode'}
        className={`p-2 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center ${
          isDark
            ? 'bg-slate-800/90 text-amber-300 hover:bg-slate-700 border border-slate-700 shadow-md'
            : 'bg-white text-amber-500 hover:bg-slate-100 border border-slate-200 shadow-sm'
        } ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 transition-transform hover:rotate-45" />
        ) : (
          <Moon className="w-4 h-4 text-indigo-600 transition-transform hover:-rotate-12" />
        )}
      </button>
    );
  }

  if (variant === 'floating') {
    return (
      <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
        <button
          type="button"
          id="theme-toggle-floating-btn"
          onClick={handleToggle}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl shadow-xl transition-all duration-300 backdrop-blur-md cursor-pointer ${
            isDark
              ? 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 shadow-black/40'
              : 'bg-white/95 hover:bg-slate-50 text-slate-800 border border-slate-200/90 shadow-slate-300/50'
          }`}
        >
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center ${
              isDark ? 'bg-amber-400/20 text-amber-300' : 'bg-indigo-100 text-indigo-600'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </div>
          <div className="text-left font-medium text-xs">
            <span className="font-bold">{isDark ? 'White Mode' : 'Dark Mode'}</span>
            <span className="text-[10px] block opacity-70">
              {isDark ? 'लाइट मोड' : 'डार्क मोड'}
            </span>
          </div>
        </button>
      </div>
    );
  }

  // Default 'pill' variant
  return (
    <button
      type="button"
      id="theme-toggle-pill-btn"
      onClick={handleToggle}
      aria-label="Toggle White/Dark Mode"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm ${
        isDark
          ? 'bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700'
          : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 shadow-slate-200'
      } ${className}`}
    >
      <div className="relative flex items-center">
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400" />
        ) : (
          <Moon className="w-4 h-4 text-indigo-600" />
        )}
      </div>
      {showLabel && (
        <span className="text-xs font-semibold tracking-wide">
          {isDark ? 'White Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
};
