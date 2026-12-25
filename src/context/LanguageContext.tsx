import React, { createContext, useContext, useState, useEffect } from 'react';
import { SupportedLanguage, LanguageInfo } from '../types';
import { UIStrings, getTranslation, TRANSLATIONS } from '../data/translations';
import { SUPPORTED_LANGUAGES } from '../data/clinicalData';
import { soundEngine } from '../audio/soundEngine';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: UIStrings;
  currentLanguageInfo: LanguageInfo;
  isLanguageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  toggleLanguageModal: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    try {
      const saved = localStorage.getItem('arogya_app_language');
      if (saved && saved in TRANSLATIONS) {
        return saved as SupportedLanguage;
      }
      return 'hi'; // Default to Hindi
    } catch {
      return 'hi';
    }
  });

  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);

  const setLanguage = (newLang: SupportedLanguage) => {
    setLanguageState(newLang);
    soundEngine.init();
    soundEngine.playWhoosh(1.2);
    try {
      localStorage.setItem('arogya_app_language', newLang);
      document.documentElement.lang = newLang;
    } catch (e) {
      console.warn('Unable to persist language to localStorage', e);
    }
  };

  useEffect(() => {
    try {
      document.documentElement.lang = language;
    } catch {}
  }, [language]);

  const currentLanguageInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[5]; // Hindi fallback

  const t = getTranslation(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        currentLanguageInfo,
        isLanguageModalOpen,
        openLanguageModal: () => setIsLanguageModalOpen(true),
        closeLanguageModal: () => setIsLanguageModalOpen(false),
        toggleLanguageModal: () => setIsLanguageModalOpen((prev) => !prev),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
