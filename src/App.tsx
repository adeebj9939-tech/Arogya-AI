import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPortal } from './components/AuthPortal';
import { NineFeaturesWorkspace } from './components/NineFeaturesWorkspace';
import { DoctorLoginPortal } from './components/DoctorLoginPortal';
import { DoctorDashboard } from './components/DoctorDashboard';
import { LanguageSelectorModal } from './components/LanguageSelectorModal';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PatientProfile, SupportedLanguage, DoctorProfile } from './types';
import { DEMO_PATIENTS } from './data/clinicalData';
import { soundEngine } from './audio/soundEngine';

type Screen = 'landing' | 'auth' | 'features_workspace' | 'doctor_login' | 'doctor_portal';

function KioskAppInner() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const { isDark } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [currentPatient, setCurrentPatient] = useState<PatientProfile>(DEMO_PATIENTS[0]);
  const [currentDoctor, setCurrentDoctor] = useState<DoctorProfile | null>(null);

  useEffect(() => {
    const handle = () => {
      soundEngine.init();
      window.removeEventListener('click', handle);
      window.removeEventListener('keydown', handle);
      window.removeEventListener('touchstart', handle);
    };
    window.addEventListener('click', handle);
    window.addEventListener('keydown', handle);
    window.addEventListener('touchstart', handle);
    return () => {
      window.removeEventListener('click', handle);
      window.removeEventListener('keydown', handle);
      window.removeEventListener('touchstart', handle);
    };
  }, []);

  const handlePatientAuthenticated = (patient: PatientProfile, lang: SupportedLanguage) => {
    setCurrentPatient(patient);
    if (lang && lang !== language) setLanguage(lang);
    setCurrentScreen('features_workspace');
  };

  const handleDoctorAuthenticated = (doctor: DoctorProfile) => {
    setCurrentDoctor(doctor);
    setCurrentScreen('doctor_portal');
  };

  return (
    <div className={`w-full min-h-screen font-sans antialiased select-none transition-colors duration-200 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <LanguageSelectorModal />

      {currentScreen === 'landing' && (
        <LandingPage
          onLaunchKioskApp={() => setCurrentScreen('auth')}
          onLaunchCinematicIntro={() => {}}
          onLaunchDoctorPortal={() => setCurrentScreen('doctor_login')}
        />
      )}

      {currentScreen === 'auth' && (
        <AuthPortal
          onAuthenticated={handlePatientAuthenticated}
          onBack={() => setCurrentScreen('landing')}
        />
      )}

      {currentScreen === 'features_workspace' && (
        <NineFeaturesWorkspace
          patient={currentPatient}
          language={language}
          onLogout={() => setCurrentScreen('landing')}
        />
      )}

      {currentScreen === 'doctor_login' && (
        <DoctorLoginPortal
          onAuthenticated={handleDoctorAuthenticated}
          onBack={() => setCurrentScreen('landing')}
        />
      )}

      {currentScreen === 'doctor_portal' && currentDoctor && (
        <DoctorDashboard
          doctor={currentDoctor}
          onLogout={() => { setCurrentDoctor(null); setCurrentScreen('landing'); }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <KioskAppInner />
      </LanguageProvider>
    </ThemeProvider>
  );
}


