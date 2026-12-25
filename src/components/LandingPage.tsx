import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, ShieldCheck, Cpu, Heart, Sparkles, Volume2, VolumeX, 
  Sun, Moon, Layers, Play, CheckCircle2, ArrowRight, Stethoscope, 
  BrainCircuit, Compass, Award, ExternalLink, Globe2, BarChart3,
  Sliders, FileText, ChevronRight, Zap, Facebook, Twitter, Instagram, 
  Linkedin, Youtube, Phone, Mail, MapPin, Building, HeartPulse, User,
  Users, Calendar, Clock, Star, MessageSquare, ChevronLeft
} from 'lucide-react';
import { LandingTheme, InteractiveElementId } from '../types';
import { ThreeCanvasLanding } from './ThreeCanvasLanding';
import { InteractiveElementDrawer } from './InteractiveElementDrawer';
import { LiveKioskSimulator } from './LiveKioskSimulator';
import { INTERACTIVE_ELEMENTS, ECOSYSTEM_MODULES, CLINICAL_METRICS, DEPLOYMENT_HOSPITALS } from '../data/landingData';
import { soundEngine } from '../audio/soundEngine';

interface LandingPageProps {
  onLaunchCinematicIntro: () => void;
  onLaunchKioskApp: () => void;
  onLaunchDoctorPortal?: () => void;
}

const DoctorAvatar: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [hasError, setHasError] = React.useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-tr from-cyan-500/20 to-teal-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
        <Stethoscope className="w-12 h-12 animate-pulse" />
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      onError={() => setHasError(true)}
      className="w-full h-full object-cover"
    />
  );
};

// Hero slides data
const HERO_SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1920&auto=format&fit=crop',
    badge: 'Next-Gen Private Limited Healthcare',
    headline: 'A Hospital Is No Place',
    highlight: 'To Be Sick!',
    sub: '"Your health is our ultimate mission. Experience next-generation clinical care designed to keep you and your family thriving, happy, and healthy."',
    subHi: '(आपका स्वास्थ्य ही हमारा संकल्प है। आधुनिक स्वास्थ्य तकनीक और सेवा के साथ एक स्वस्थ और उज्जवल कल की ओर।)',
    pos: 'object-top',
  },
  {
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1920&auto=format&fit=crop',
    badge: 'ABDM Integrated Smart Kiosk',
    headline: 'Healthcare Reimagined',
    highlight: 'With AI Power!',
    sub: '"Autonomous clinical intake, multi-lingual SOAP history capture, and real-time ABDM EHR synchronization at every touchpoint."',
    subHi: '(कृत्रिम बुद्धिमत्ता द्वारा संचालित स्वास्थ्य सेवा — तेज़, सुरक्षित, और सटीक।)',
    pos: 'object-center',
  },
  {
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1920&auto=format&fit=crop',
    badge: 'Serving Bihar & Beyond',
    headline: 'Trusted Care for Every',
    highlight: 'Patient & Family',
    sub: '"From emergency triage to AYUSH wellness — our network of specialist physicians ensures no patient waits longer than necessary."',
    subHi: '(बिहार और उसके आगे — हर मरीज़ को समय पर, उत्तम चिकित्सा सेवा देना हमारा संकल्प।)',
    pos: 'object-top',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchCinematicIntro,
  onLaunchKioskApp,
  onLaunchDoctorPortal,
}) => {
  const [theme, setTheme] = useState<LandingTheme>('pearl_teal');
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [activeElementId, setActiveElementId] = useState<InteractiveElementId>('none');
  const [is16x9Aspect, setIs16x9Aspect] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(DEPLOYMENT_HOSPITALS[0]);
  const [heroSlide, setHeroSlide] = useState(0);

  const nextSlide = () => setHeroSlide(prev => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setHeroSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Auto-advance hero slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  // Deployment Configurator State
  const [kioskUnits, setKioskUnits] = useState(12);
  const [deploymentLocationType, setDeploymentLocationType] = useState('Hospital Emergency Wing');

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactDept, setContactDept] = useState('General Medicine');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const isPearl = theme === 'pearl_teal';
  const currentSlide = HERO_SLIDES[heroSlide];

  const toggleTheme = () => {
    soundEngine.playClick();
    setTheme(prev => prev === 'pearl_teal' ? 'deep_slate' : 'pearl_teal');
  };

  const toggleAudio = () => {
    const nextMuted = !isAudioMuted;
    setIsAudioMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.init();
      soundEngine.playWhoosh();
    }
  };

  const handleSelect3DElement = (id: InteractiveElementId) => {
    soundEngine.playClick();
    setActiveElementId(id);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();
    setFormSubmitted(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setFormSubmitted(false);
    }, 4000);
  };

  const activeElementInfo = activeElementId !== 'none' ? INTERACTIVE_ELEMENTS[activeElementId] : null;

  return (
    <div className={`min-h-screen transition-colors duration-500 selection:bg-cyan-500 selection:text-white ${
      isPearl 
        ? 'bg-[#edf3f5] text-slate-900' 
        : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Background Grids and Soft Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={isPearl ? 'tech-grid-light absolute inset-0 opacity-20' : 'tech-grid absolute inset-0 opacity-25'} />
        <div className={`absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none ${
          isPearl ? 'bg-cyan-100/20' : 'bg-cyan-500/5'
        }`} />
      </div>

      <div className="relative z-30 w-full px-4 sm:px-8 py-3">
        <div className="max-w-[1500px] mx-auto">
          <header className="flex items-center justify-between gap-3 rounded-[18px] border border-slate-200/80 bg-white/95 px-3 py-2 shadow-[0_1px_0_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3 min-w-0 shrink-0">
              <div className="w-[60px] h-[60px] rounded-[14px] border border-slate-200 bg-white px-2 py-1.5 shadow-sm">
                <div className="w-full h-full rounded-[10px] bg-gradient-to-br from-cyan-500 via-sky-500 to-teal-400 flex items-center justify-center shadow-sm">
                  <HeartPulse className="w-5.5 h-5.5 text-slate-950" />
                </div>
              </div>

              <div className="flex flex-col justify-center leading-none rounded-[14px] border border-slate-200 bg-white px-3.5 py-2 shadow-sm">
                <div className="flex items-center">
                  <span className="text-[21px] font-black tracking-tight text-slate-900">AROGYA</span>
                  <span className="text-[15px] font-bold text-cyan-500 ml-1.5">AI</span>
                  <span className="text-[21px] font-black tracking-tight text-slate-900 ml-1.5">KIOSK</span>
                </div>
                <div className="mt-1 text-[6.5px] font-bold tracking-[0.18em] text-cyan-600 uppercase text-left">
                  AUTOMATED HEALTHCARE ECOSYSTEM
                </div>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-black uppercase tracking-wider text-slate-700 whitespace-nowrap">
              <a href="#hero" className="hover:text-cyan-600 transition-colors">HOME</a>
              <a href="#services" className="hover:text-cyan-600 transition-colors">SERVICES</a>
              <a href="#three-d-kiosk" className="hover:text-cyan-600 transition-colors">AI CABINET</a>
              <a href="#team" className="hover:text-cyan-600 transition-colors">TEAM</a>
              <a href="#deployments" className="hover:text-cyan-600 transition-colors">TELEMETRY</a>
              <a href="#contact" className="hover:text-cyan-600 transition-colors">CONTACT US</a>
            </nav>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <button
                onClick={toggleAudio}
                title={isAudioMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:text-slate-900 transition-colors"
              >
                {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-500" />}
              </button>

              <button
                onClick={toggleTheme}
                title={isPearl ? 'Switch to Deep Slate Blue' : 'Switch to Clean Pearl White'}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 flex items-center justify-center hover:text-slate-900 transition-colors"
              >
                {isPearl ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
              </button>

              <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-700">
                <Clock className="w-3 h-3" />
                <span>16:9</span>
              </div>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  onLaunchKioskApp();
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>PATIENT<br className="hidden md:block" />CHECK-IN</span>
              </button>

              {onLaunchDoctorPortal && (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onLaunchDoctorPortal();
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
                >
                  <Stethoscope className="w-3.5 h-3.5 text-slate-950" />
                  <span>DOCTOR<br className="hidden md:block" />LOGIN</span>
                </button>
              )}
            </div>
          </header>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* HERO SLIDER SECTION */}
      {/* ---------------------------------------------------- */}
      <section id="hero" className="relative w-full overflow-hidden border-b border-slate-200/80 bg-[#edf3f5] dark:border-slate-900" style={{ minHeight: '680px' }}>
        {/* Background Doctor Slide — full visible */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full relative">
            <img 
              key={heroSlide}
              src={currentSlide.img}
              alt="Professional Healthcare Doctor" 
              className="w-full h-full object-cover transition-opacity duration-700"
              style={{ objectPosition: '70% center' }}
            />
            {/* Left-side heavy gradient so text is readable */}
            <div className={`absolute inset-0 ${
              isPearl 
                ? 'bg-gradient-to-r from-white/98 via-white/85 via-50% to-white/10' 
                : 'bg-gradient-to-r from-slate-950/98 via-slate-950/80 via-50% to-transparent'
            }`} />
            {/* Bottom fade */}
            <div className={`absolute inset-0 ${
              isPearl
                ? 'bg-gradient-to-b from-transparent via-transparent to-slate-50'
                : 'bg-gradient-to-b from-transparent via-transparent to-slate-950'
            }`} />
          </div>
        </div>

        {/* Prev Slider Arrow */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Next Slider Arrow */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Hero Content HUD */}
        <div className="max-w-7xl mx-auto px-4 sm:px-16 py-20 sm:py-32 relative z-10">
          <div className="max-w-xl space-y-6 text-left">
            {/* Slider Dots Indicator */}
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroSlide(i)}
                  className={`rounded-full transition-all cursor-pointer ${
                    i === heroSlide
                      ? 'w-6 h-2.5 bg-cyan-500'
                      : 'w-2.5 h-2.5 bg-slate-400/50 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            {/* Micro Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 text-xs font-mono font-bold tracking-wider uppercase">
              <Building className="w-3.5 h-3.5 text-cyan-500" />
              <span>NEXT-GEN PRIVATE LIMITED HEALTHCARE</span>
            </div>

            <h1 className="text-[4.1rem] sm:text-[5.7rem] font-black tracking-[-0.07em] leading-[0.82] text-slate-900">
              A Hospital Is No <br />
              Place <br />
              <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-teal-500 bg-clip-text text-transparent">
                To Be Sick!
              </span>
            </h1>

            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-slate-600 max-w-[760px] font-medium">
              "Your health is our ultimate mission. Experience next-generation clinical care designed to keep you and your family thriving, happy, and healthy."
              <span className="block mt-2 text-[17px] sm:text-[18px] text-cyan-600 font-bold font-sans">
                (आपका स्वास्थ्य ही हमारा संकल्प है। आधुनिक स्वास्थ्य तकनीक और सेवा के साथ एक स्वस्थ और उज्जवल कल की ओर।)
              </span>
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onLaunchKioskApp();
                }}
                className="px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 shadow-lg shadow-cyan-500/25 transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                BOOK NOW (चेक-इन करें)
              </button>
              
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white transition-all text-center flex items-center justify-center cursor-pointer"
              >
                CONTACT US
              </a>
            </div>
          </div>
        </div>

        {/* Height spacing to accommodate overlapping cards */}
        <div className="h-28 sm:h-36 pointer-events-none" />
      </section>

      {/* ---------------------------------------------------- */}
      {/* OVERLAPPING SERVICE CARDS */}
      {/* ---------------------------------------------------- */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 -mt-28 sm:-mt-36">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Card 1: Emergency Care */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl ${
            isPearl 
              ? 'bg-white border-slate-200/90 shadow-lg shadow-slate-300/30' 
              : 'bg-slate-900 border-slate-800 shadow-2xl shadow-black/60'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-5 border border-rose-500/20">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">Emergency Care</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus maecenas. Emergency triage active 24/7.
            </p>
            <a href="#services" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-500 dark:text-cyan-400 mt-4 hover:underline">
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Gynaecological */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl ${
            isPearl 
              ? 'bg-white border-slate-200/90 shadow-lg shadow-slate-300/30' 
              : 'bg-slate-900 border-slate-800 shadow-2xl shadow-black/60'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-500 mb-5 border border-cyan-500/20">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">Gynaecological</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus maecenas. Specialized women care wings.
            </p>
            <a href="#services" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-500 dark:text-cyan-400 mt-4 hover:underline">
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 3: Dental Care */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl ${
            isPearl 
              ? 'bg-white border-slate-200/90 shadow-lg shadow-slate-300/30' 
              : 'bg-slate-900 border-slate-800 shadow-2xl shadow-black/60'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-5 border border-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">Dental Services</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus maecenas. Digital scanning and pain-free care.
            </p>
            <a href="#services" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-500 dark:text-cyan-400 mt-4 hover:underline">
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 4: AI Telehealth Kiosk */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl md:col-span-3 lg:col-span-1 bg-gradient-to-tr from-cyan-500/10 to-teal-500/10 ${
            isPearl 
              ? 'border-cyan-200 shadow-lg shadow-slate-300/30' 
              : 'border-cyan-500/30 shadow-2xl shadow-cyan-950/20'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center text-slate-950 mb-5 shadow-sm font-black">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">AI Kiosk Triage</h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Autonomous multi-lingual intake, Ashtavidha diagnostics, and instant national ABDM health grid synchronization.
            </p>
            <button 
              onClick={onLaunchKioskApp}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 mt-4 hover:underline cursor-pointer"
            >
              <span>Test Live Kiosk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* SERVICES DESCRIPTION DETAILS */}
      {/* ---------------------------------------------------- */}
      <section id="services" className="py-24 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 mb-3">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>HEALTH SERVICES OVERVIEW</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight">
              Hospitality-Infused Private Clinical Care
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We deliver premium outpatient and inpatient healthcare, powered by cutting-edge medical artificial intelligence and the Digital Personal Data Protection Act (DPDP) standard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-3xl border ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <Users className="w-8 h-8 text-cyan-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">OPD Consultation</h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Highly qualified consultant doctors across all major specialities including Cardiology, Paediatrics, Neurology, and AYUSH traditional medicines.
              </p>
            </div>
            <div className={`p-8 rounded-3xl border ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <Clock className="w-8 h-8 text-teal-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">24x7 Fast Triage</h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Zero waiting queue with our AI Kiosk. Instantly registers and analyzes vitals, compiling SOAP briefs for direct physician evaluation.
              </p>
            </div>
            <div className={`p-8 rounded-3xl border ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <Star className="w-8 h-8 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Integrative Diagnostics</h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Unified modern screening together with traditional AYUSH diagnostic methods, providing Prakriti assessments and holistic wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* KIOSK 3D CABINET SHOWCASE */}
      {/* ---------------------------------------------------- */}
      <section id="three-d-kiosk" className="py-20 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-teal-600 dark:text-teal-400 bg-teal-500/10 border border-teal-500/30">
                <Cpu className="w-3.5 h-3.5" />
                <span>3D HARDWARE SHOWCASE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight mt-2">
                Interactive AI Kiosk Architecture
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-cyan-500" />
                <span>LiDAR Hardware Diagnostics</span>
              </span>
            </div>
          </div>

          {/* Interactive 3D Canvas Box */}
          <div className={`relative w-full rounded-3xl overflow-hidden border transition-all duration-700 ${
            is16x9Aspect ? 'aspect-video max-w-6xl mx-auto' : 'h-[620px] sm:h-[720px]'
          } ${
            isPearl 
              ? 'bg-gradient-to-b from-white via-slate-50 to-slate-100 border-slate-200/90 shadow-2xl shadow-slate-300/40' 
              : 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-cyan-500/30 shadow-2xl shadow-cyan-950/60'
          }`}>
            <ThreeCanvasLanding
              theme={theme}
              activeElement={activeElementId}
              onElementSelect={handleSelect3DElement}
              aspectRatioLocked={is16x9Aspect}
            />

            {/* HUD Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 pointer-events-none">
              <div className="max-w-4xl mx-auto glass-pearl dark:glass-pearl-dark rounded-2xl p-4 pointer-events-auto border border-cyan-500/25">
                <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-bold">
                    <Sliders className="w-3.5 h-3.5" />
                    CLINICAL CABINET EXPLORER — CLICK NODES TO INSPECT
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    onClick={() => handleSelect3DElement('hologram_vitals')}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      activeElementId === 'hologram_vitals'
                        ? 'bg-teal-500/20 border-teal-500 text-teal-700 dark:text-teal-300 shadow-md'
                        : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <Activity className="w-4 h-4 text-teal-500" />
                      <span>Hologram Vitals</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelect3DElement('stethoscope')}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      activeElementId === 'stethoscope'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-700 dark:text-cyan-300 shadow-md'
                        : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <Stethoscope className="w-4 h-4 text-cyan-500" />
                      <span>Stethoscope AI</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelect3DElement('brain_node')}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      activeElementId === 'brain_node'
                        ? 'bg-sky-500/20 border-sky-500 text-sky-700 dark:text-sky-300 shadow-md'
                        : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <BrainCircuit className="w-4 h-4 text-sky-500" />
                      <span>AI Brain Node</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelect3DElement('health_meters')}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      activeElementId === 'health_meters'
                        ? 'bg-teal-500/20 border-teal-500 text-teal-700 dark:text-teal-300 shadow-md'
                        : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <BarChart3 className="w-4 h-4 text-teal-500" />
                      <span>Health Meters</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* MEDICAL TEAM SECTION */}
      {/* ---------------------------------------------------- */}
      <section id="team" className="py-24 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>OUR SPECIALISTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight">
              Experienced Medical Team
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Our clinic houses clinical directors and medical engineers dedicated to premium client care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dr 1 */}
            <div className={`p-6 rounded-3xl border text-center ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 border-2 border-cyan-500">
                <DoctorAvatar 
                  src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=300&auto=format&fit=crop" 
                  alt="Dr. Rajesh Kumar Verma" 
                />
              </div>
              <h3 className="text-lg font-bold">Dr. Rajesh Verma</h3>
              <p className="text-xs text-cyan-500 font-bold uppercase tracking-wider mt-1">Chief of Cardiology</p>
              <p className="text-xs text-slate-500 mt-3">52-year clinical expert advising national health stacks.</p>
            </div>

            {/* Dr 2 */}
            <div className={`p-6 rounded-3xl border text-center ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 border-2 border-cyan-500">
                <DoctorAvatar 
                  src="https://images.unsplash.com/photo-1594824813573-246434e33963?q=80&w=300&auto=format&fit=crop" 
                  alt="Dr. Anita Devi Sharma" 
                />
              </div>
              <h3 className="text-lg font-bold">Dr. Anita Sharma</h3>
              <p className="text-xs text-cyan-500 font-bold uppercase tracking-wider mt-1">AYUSH Consultations</p>
              <p className="text-xs text-slate-500 mt-3">Lead specialist in Ashtavidha and integrative wellness.</p>
            </div>

            {/* Dr 3 */}
            <div className={`p-6 rounded-3xl border text-center ${isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/60 border-slate-800'}`}>
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 border-2 border-cyan-500">
                <DoctorAvatar 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=300&auto=format&fit=crop" 
                  alt="Dr. Md. Tariq Anwar" 
                />
              </div>
              <h3 className="text-lg font-bold">Dr. Tariq Anwar</h3>
              <p className="text-xs text-cyan-500 font-bold uppercase tracking-wider mt-1">General Medicine</p>
              <p className="text-xs text-slate-500 mt-3">Expert in clinical emergency triage and trauma services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* TELEMETRY & LIVE HOSPITAL NETWORK */}
      {/* ---------------------------------------------------- */}
      <section id="deployments" className="py-24 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-blue-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/30 mb-3">
              <Globe2 className="w-3.5 h-3.5" />
              <span>GLOBAL HEALTH NETWORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight">
              Hospital Operations Center
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Monitoring active telemedicine nodes and patient telemetry streams across regional centers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Hosp list */}
            <div className="space-y-3">
              {DEPLOYMENT_HOSPITALS.map((hosp) => (
                <button
                  key={hosp.name}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedHospital(hosp);
                  }}
                  className={`w-full p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    selectedHospital.name === hosp.name
                      ? isPearl
                        ? 'bg-teal-50 border-teal-500 shadow-md text-slate-900'
                        : 'bg-cyan-500/20 border-cyan-400 shadow-md text-white'
                      : isPearl
                        ? 'bg-white border-slate-200 hover:border-cyan-400 text-slate-700'
                        : 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{hosp.name}</span>
                    <span className="text-xs font-mono text-emerald-500 font-bold">{hosp.uptime}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                    <span>{hosp.location}</span>
                    <span className="font-mono text-cyan-600 dark:text-cyan-400">{hosp.kiosksActive} active</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Live stream telemetry */}
            <div className={`lg:col-span-2 p-6 sm:p-8 rounded-3xl border ${
              isPearl ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900/80 border-cyan-500/30'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase">Active Node Telemetry</span>
                  <h3 className="text-xl font-bold mt-0.5">{selectedHospital.name}</h3>
                  <p className="text-xs text-slate-500">{selectedHospital.location} • {selectedHospital.type}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>ONLINE 100%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-6">
                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-850 border-slate-850'}`}>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Node Pods</span>
                  <div className="text-xl font-bold font-mono text-teal-600 dark:text-teal-400 mt-1">{selectedHospital.kiosksActive} Units</div>
                </div>
                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-850 border-slate-850'}`}>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Intakes Served</span>
                  <div className="text-xl font-bold font-mono text-cyan-600 dark:text-cyan-400 mt-1">{selectedHospital.patientsServed}</div>
                </div>
                <div className={`p-4 rounded-2xl border ${isPearl ? 'bg-slate-50 border-slate-200' : 'bg-slate-850 border-slate-850'}`}>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Network Delay</span>
                  <div className="text-xl font-bold font-mono text-sky-600 dark:text-sky-400 mt-1">14 ms</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 text-cyan-400 font-mono text-xs border border-cyan-500/20">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800 text-[10px] text-slate-500">
                  <span>LIVE EVENT LOG STREAM</span>
                  <span>GEO: {selectedHospital.lat.toFixed(2)}°N, {selectedHospital.lng.toFixed(2)}°E</span>
                </div>
                <div className="space-y-1 text-[11px] leading-relaxed">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">[0.02s]</span>
                    <span>LiDAR vital checks synced successfully — Sinus rhythm confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">[0.18s]</span>
                    <span>Phonocardiogram acoustics pushed to ABDM repository (Patient verified)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* CAPACITY PLANNER */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-10 rounded-3xl border glass-pearl dark:glass-pearl-dark border-cyan-500/25">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-teal-600 dark:text-teal-400 bg-teal-500/10 border border-teal-500/30 mb-2">
                <Sliders className="w-3.5 h-3.5" />
                <span>CLINICAL EFFICIENCY CALCULATOR</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight">
                Calculate Kiosk Triage Capacity
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Configure your deployment to save hours in patient registration and initial triage.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="text-[10px] font-mono text-slate-500 uppercase block mb-2 font-bold">
                  Clinical Location Type
                </label>
                <select
                  value={deploymentLocationType}
                  onChange={(e) => setDeploymentLocationType(e.target.value)}
                  className={`w-full px-4 py-3 rounded-2xl border text-xs font-bold focus:ring-2 focus:ring-cyan-400 focus:outline-none ${
                    isPearl ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  <option value="Hospital Emergency Wing">Hospital Emergency Wing</option>
                  <option value="Corporate HQ & Campus Health Center">Corporate HQ & Campus Health Center</option>
                  <option value="Municipal Smart Clinic Network">Municipal Smart Clinic Network</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase mb-2 font-bold">
                  <span>Number of Units</span>
                  <span className="text-cyan-500 font-bold">{kioskUnits} units</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={50}
                  step={1}
                  value={kioskUnits}
                  onChange={(e) => setKioskUnits(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-center">
              <div>
                <div className="text-[10px] font-mono text-slate-500">ANNUAL THROUGHPUT</div>
                <div className="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-1">
                  {(kioskUnits * 42000).toLocaleString()}+
                </div>
                <span className="text-[9px] text-slate-400">intakes/year</span>
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-500">TRIAGE TIME SAVED</div>
                <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mt-1">
                  {(kioskUnits * 11500).toLocaleString()} hrs
                </div>
                <span className="text-[9px] text-slate-400">saved/year</span>
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-500">ACCELERATION INDEX</div>
                <div className="text-2xl font-bold text-sky-600 dark:text-sky-400 mt-1">
                  8.4x
                </div>
                <span className="text-[9px] text-slate-400">faster check-in</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* CONTACT & APPOINTMENT FORM */}
      {/* ---------------------------------------------------- */}
      <section id="contact" className="py-24 px-4 sm:px-8 border-t border-slate-200/80 dark:border-slate-900">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 mb-3">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>INQUIRY FORM</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight">
              Contact Health Services
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              Send us a message or schedule a demonstration of our clinical intake kiosk systems.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono text-slate-500 uppercase block mb-1 font-bold">Your Name</label>
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl border text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none ${
                  isPearl ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-800 text-slate-200'
                }`}
                placeholder="Enter full name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono text-slate-500 uppercase block mb-1 font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-2xl border text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none ${
                    isPearl ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-800 text-slate-200'
                  }`}
                  placeholder="name@email.com"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-slate-500 uppercase block mb-1 font-bold">Department</label>
                <select
                  value={contactDept}
                  onChange={(e) => setContactDept(e.target.value)}
                  className={`w-full px-4 py-3 rounded-2xl border text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none ${
                    isPearl ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-800 text-slate-200'
                  }`}
                >
                  <option value="General Medicine">General Medicine</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="AYUSH Diagnostics">AYUSH Diagnostics</option>
                  <option value="IT & Kiosk Integrations">IT & Kiosk Integrations</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono text-slate-500 uppercase block mb-1 font-bold">Your Message</label>
              <textarea
                required
                rows={4}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className={`w-full px-4 py-3 rounded-2xl border text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none ${
                  isPearl ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-900 border-slate-800 text-slate-200'
                }`}
                placeholder="How can we assist you?"
              />
            </div>

            {formSubmitted ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold text-center">
                Inquiry submitted successfully! Our hospital administration will contact you shortly.
              </div>
            ) : (
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-xs text-slate-950 bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
              >
                Submit Inquiry
              </button>
            )}
          </form>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FOOTER */}
      {/* ---------------------------------------------------- */}
      <footer className={`px-4 sm:px-8 py-12 border-t text-xs relative z-10 transition-colors duration-300 ${
        isPearl 
          ? 'bg-slate-900 border-slate-800 text-slate-400' 
          : 'bg-slate-950 border-slate-900 text-slate-500'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-cyan-500 flex items-center justify-center text-slate-950 font-bold">
              <HeartPulse className="w-4.5 h-4.5 text-slate-950" />
            </div>
            <div>
              <div className="font-bold text-slate-200">HEALTH SERVICES Pvt. Ltd.</div>
              <div className="text-[10px] text-slate-500">Autonomous Clinical Systems & Premium Medical Diagnostics</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>HIPAA Compliant</span>
            <span>•</span>
            <span>ISO 27001 Certified</span>
            <span>•</span>
            <span>ABDM Milestone 1/2/3</span>
            <span>•</span>
            <span>DPDP Act Section 6</span>
          </div>

          <div className="text-[10px] font-mono text-slate-500">
            © 2026 HEALTH SERVICES PVT. LTD. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* Detail drawer for 3D elements */}
      <InteractiveElementDrawer
        element={activeElementInfo}
        onClose={() => setActiveElementId('none')}
        theme={theme}
        onOpenKioskDemo={() => setIsSimulatorOpen(true)}
      />

      {/* Virtual kiosk checkup simulator */}
      <LiveKioskSimulator
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        theme={theme}
      />
    </div>
  );
};
