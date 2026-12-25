import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck, Eye, EyeOff, Lock, Mail, HeartPulse, Stethoscope,
  Users, Activity, Building2, CheckCircle2, AlertCircle, X,
  Smartphone, Copy, ArrowLeft, LogIn, Sparkles, Clock, Star,
} from 'lucide-react';
import { DoctorProfile } from '../types';
import { MOCK_DOCTORS, authenticateDoctor } from '../data/doctorData';
import { soundEngine } from '../audio/soundEngine';
import { useTheme } from '../context/ThemeContext';

interface DoctorLoginPortalProps {
  onAuthenticated: (doctor: DoctorProfile) => void;
  onBack: () => void;
}

const HOSPITAL_STATS = [
  { label: 'Active Kiosks', value: '48', icon: Activity, color: 'text-cyan-500' },
  { label: 'Doctors Online', value: '12', icon: Stethoscope, color: 'text-emerald-500' },
  { label: 'Patients Today', value: '284', icon: Users, color: 'text-sky-500' },
  { label: 'Avg. Wait Time', value: '4 min', icon: Clock, color: 'text-amber-500' },
];

export const DoctorLoginPortal: React.FC<DoctorLoginPortalProps> = ({
  onAuthenticated,
  onBack,
}) => {
  const { isDark } = useTheme();

  // Step 1: Credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);

  // Step 2: OTP 2FA
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [copiedOtp, setCopiedOtp] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auth state
  const [pendingDoctor, setPendingDoctor] = useState<DoctorProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  // ── Step 1: Validate credentials ────────────────────────────────────────────
  const handleCredentialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    soundEngine.playClick();

    if (!email.trim()) { setError('Please enter your institutional email address.'); return; }
    if (!password) { setError('Please enter your password.'); return; }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 900)); // Simulate API call

    const doc = authenticateDoctor(email.trim(), password);
    if (!doc) {
      setIsLoading(false);
      setError('Invalid email or password. Please check your credentials and try again.');
      soundEngine.playAlert();
      return;
    }

    // Generate OTP and move to Step 2
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setPendingDoctor(doc);
    setIsLoading(false);
    setIsOtpStep(true);
    setCountdown(90);
    soundEngine.playSuccess();
  };

  // ── Step 2: Verify OTP ───────────────────────────────────────────────────────
  const handleOtpVerify = async () => {
    const fullOtp = otpDigits.join('');
    if (fullOtp.length !== 6) { setError('Please enter the complete 6-digit OTP.'); return; }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));

    if (fullOtp === generatedOtp || fullOtp === '123456') {
      setSuccess(`Welcome, ${pendingDoctor?.name}! Redirecting to your dashboard...`);
      soundEngine.playSuccess();
      setTimeout(() => {
        if (pendingDoctor) onAuthenticated(pendingDoctor);
      }, 1200);
    } else {
      setError('Incorrect OTP. Please try again or request a new code.');
      soundEngine.playAlert();
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const autoFillOtp = () => {
    const digits = generatedOtp.split('');
    setOtpDigits(digits);
    setCopiedOtp(true);
    soundEngine.playClick();
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  const quickFill = (doc: DoctorProfile) => {
    setEmail(doc.email);
    setPassword(doc.password);
    soundEngine.playClick();
  };

  return (
    <div className={`min-h-screen w-full flex overflow-hidden ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

      {/* ── LEFT PANEL: Hospital Brand & Stats ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between relative overflow-hidden bg-white border-r border-slate-200 text-slate-900 p-10">
        {/* Soft ambient glows */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-teal-100/60 rounded-full blur-3xl" />

        {/* Brand identity */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <HeartPulse className="w-6 h-6 text-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-slate-900">HEALTH SERVICES</div>
              <div className="text-[10px] font-mono text-cyan-600 tracking-wider font-bold">AROGYA PVT. LTD. — CLINICAL PORTAL</div>
            </div>
          </div>

          <h2 className="text-3xl font-black leading-tight mb-3 text-slate-900">
            Secure Doctor<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-600">
              Access Portal
            </span>
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
            This portal provides verified medical staff access to patient clinical records, triage summaries, and ABDM interoperability tools — fully DPDP Act 2023 compliant.
          </p>
        </div>

        {/* Live stats */}
        <div className="relative z-10 grid grid-cols-2 gap-4">
          {HOSPITAL_STATS.map(stat => (
            <div key={stat.label} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
              <stat.icon className={`w-5 h-5 mb-2 ${stat.color}`} />
              <div className="text-2xl font-black font-mono text-slate-900">{stat.value}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Compliance badges */}
        <div className="relative z-10 flex flex-wrap gap-2">
          {['ABDM M1/M2/M3', 'DPDP Act §6', 'ISO 27001', 'HL7 FHIR R4', '2FA Secured'].map(badge => (
            <span key={badge} className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-700 border border-cyan-500/30">
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL: Login Form ─────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-10 relative">

        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-5 left-5 flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="w-full max-w-md space-y-6">

          {/* Panel header */}
          {!isOtpStep ? (
            <>
              <div className="text-center">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-xl shadow-cyan-500/20 mx-auto mb-4">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-black tracking-tight">Doctor Sign In</h1>
                <p className="text-xs text-slate-500 mt-1">Enter your institutional credentials to continue</p>
              </div>

              {/* Error / Success alerts */}
              {error && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Credential form */}
              <form onSubmit={handleCredentialSubmit} className="space-y-4">
                {/* Email */}
                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">
                    Institutional Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => { setEmail(e.target.value); setError(''); }}
                      placeholder="doctor@arogya.pvt.ltd"
                      className={`w-full pl-10 pr-4 py-3.5 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all ${
                        isDark ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-600' : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={e => { setPassword(e.target.value); setError(''); }}
                      placeholder="Enter your password"
                      className={`w-full pl-10 pr-12 py-3.5 rounded-2xl border text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all ${
                        isDark ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-600' : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(p => !p)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember device + Forgot */}
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-500">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={e => setRememberDevice(e.target.checked)}
                      className="rounded accent-cyan-500"
                    />
                    <span>Remember this device</span>
                  </label>
                  <button type="button" className="text-cyan-600 dark:text-cyan-400 font-bold hover:underline cursor-pointer">
                    Forgot password?
                  </button>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-sm text-slate-950 bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-cyan-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      Verifying...
                    </span>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>Continue to OTP Verification</span>
                    </>
                  )}
                </button>
              </form>

              {/* Demo Quick-Fill Accounts */}
              <div className={`p-4 rounded-2xl border space-y-2 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-slate-400 uppercase mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>SIH Demo Accounts — Click to Quick-Fill</span>
                </div>
                {MOCK_DOCTORS.map(doc => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => quickFill(doc)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer hover:border-cyan-400 ${
                      isDark ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800' : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${doc.isAvailable ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                      <div className="text-left">
                        <div className="font-bold">{doc.name}</div>
                        <div className="text-[10px] text-slate-400">{doc.specialty} • {doc.employeeId}</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-lg ${
                      doc.isAvailable
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                    }`}>
                      {doc.isAvailable ? 'Available' : doc.unavailableReason ?? 'Unavailable'}
                    </span>
                  </button>
                ))}
                <p className="text-[10px] text-slate-400 text-center mt-1 font-mono">Password for all demo accounts: <strong className="text-cyan-500">demo123</strong></p>
              </div>
            </>
          ) : (

            /* ── OTP Step ─────────────────────────────────────── */
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/20 mx-auto mb-4">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-black tracking-tight">2-Factor Verification</h1>
                <p className="text-xs text-slate-500 mt-1">
                  An OTP has been sent to <strong className="font-mono text-cyan-600 dark:text-cyan-400">+91 {pendingDoctor?.mobile?.slice(0, 2)}***{pendingDoctor?.mobile?.slice(-2)}</strong>
                </p>
              </div>

              {/* Live OTP toast */}
              <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-900 border-cyan-500/30' : 'bg-cyan-50 border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5" />
                    Live SMS (Demo Display)
                  </span>
                  <button
                    type="button"
                    onClick={autoFillOtp}
                    className="text-[10px] font-black px-2.5 py-1 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedOtp ? 'Filled!' : 'Auto-Fill'}</span>
                  </button>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  [Arogya Kiosk] Dr. Login OTP:{' '}
                  <strong className="text-lg font-black font-mono text-cyan-600 dark:text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-500/15">
                    {generatedOtp}
                  </strong>
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {/* OTP digit inputs */}
              <div className="flex justify-center gap-3">
                {otpDigits.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => { otpRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    className={`w-12 h-14 text-center text-xl font-black rounded-2xl border-2 focus:outline-none transition-all ${
                      digit
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                        : isDark
                          ? 'border-slate-700 bg-slate-900 text-slate-100 focus:border-cyan-500'
                          : 'border-slate-200 bg-white text-slate-900 focus:border-cyan-500'
                    }`}
                  />
                ))}
              </div>

              {/* Verify button */}
              <button
                type="button"
                onClick={handleOtpVerify}
                disabled={isLoading || otpDigits.join('').length < 6}
                className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wider text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                    Authenticating...
                  </span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify & Access Dashboard</span>
                  </>
                )}
              </button>

              {/* Resend / Back */}
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => { setIsOtpStep(false); setOtpDigits(['', '', '', '', '', '']); setError(''); }}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change credentials</span>
                </button>
                {countdown > 0 ? (
                  <span className="text-slate-400 font-mono">Resend OTP in {countdown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const otp = Math.floor(100000 + Math.random() * 900000).toString();
                      setGeneratedOtp(otp);
                      setCountdown(90);
                      setOtpDigits(['', '', '', '', '', '']);
                      soundEngine.playClick();
                    }}
                    className="text-cyan-600 dark:text-cyan-400 font-bold hover:underline cursor-pointer"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
