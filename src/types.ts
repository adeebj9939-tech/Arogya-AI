export type AuthMethod = 'aadhaar' | 'abha' | 'mobile';

export type AppTheme = 'dark' | 'light';

export type SupportedLanguage = 
  // Bihar Regional Languages
  | 'bho' // Bhojpuri (भोजपुरी)
  | 'mai' // Maithili (मैथिली)
  | 'mag' // Magahi (मगही)
  | 'ang' // Angika (अंगिका)
  | 'baj' // Bajjika (बज्जिका)
  | 'hi'  // Hindi (हिन्दी)
  | 'ur'  // Urdu (اردو)
  // Out of Bihar / Pan-Indian Languages
  | 'en'  // English
  | 'bn'  // Bengali (বাংলা)
  | 'or'  // Odia (ଓଡ଼ିଆ)
  | 'pa'  // Punjabi (ਪੰਜਾਬੀ)
  | 'mr'  // Marathi (मराठी)
  | 'gu'  // Gujarati (ગુજરાતી)
  | 'te'  // Telugu (తెలుగు)
  | 'ta'  // Tamil (தமிழ்)
  | 'kn'  // Kannada (ಕನ್ನಡ)
  | 'ml'  // Malayalam (മലയാളം)
  | 'as'; // Assamese (অসমীয়া)

export interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  voiceCode: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  aadhaarNumber?: string;
  abhaId: string;
  abhaAddress: string;
  photoUrl?: string;
  bloodGroup?: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  abdmLinked: boolean;
  consentGranted: boolean;
  consentTimestamp?: string;
}

// ─── Doctor Portal Types ──────────────────────────────────────────────────────

export type DoctorSpecialty =
  | 'General Medicine'
  | 'Cardiology'
  | 'AYUSH'
  | 'Paediatrics'
  | 'Dental'
  | 'Gynaecology'
  | 'Orthopaedics'
  | 'Neurology';

export interface DoctorProfile {
  id: string;
  employeeId: string;   // e.g. "DOC-001"
  name: string;
  email: string;
  password: string;     // plaintext for demo; hash in production
  specialty: DoctorSpecialty;
  department: string;
  qualifications: string;
  experience: string;   // e.g. "12 years"
  photoUrl?: string;
  mobile: string;
  isAvailable: boolean;
  unavailableReason?: string;  // e.g. "In OT", "Emergency Leave", "Shift End"
  availableFrom?: string;      // ISO time string
  availableTo?: string;
}

export type AppointmentStatus = 'scheduled' | 'completed' | 'transferred' | 'cancelled' | 'in_progress';

export interface AppointmentRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  scheduledAt: string;        // ISO datetime
  department: string;
  status: AppointmentStatus;
  chiefComplaint: string;
  urgency: 'routine' | 'priority' | 'emergency';
  handoverNote?: DoctorHandoverNote;
  transferredToDoctorId?: string;
}

export interface DoctorHandoverNote {
  id: string;
  fromDoctorId: string;
  fromDoctorName: string;
  toDoctorId: string;
  toDoctorName: string;
  patientId: string;
  patientName: string;
  reason: string;
  clinicalNotes: string;
  consentVerified: boolean;
  consentMethod: 'pre-granted' | 'otp-reconfirmed' | 'verbal-emergency';
  timestamp: string;
}

// ─────────────────────────────────────────────────────────────────────────────

export type TriageUrgency = 'routine' | 'priority' | 'emergency';

export interface SocratesHistory {
  site: string;
  onset: string;
  character: string;
  radiation: string;
  associations: string[];
  timing: string;
  exacerbatingFactors: string[];
  relievingFactors: string[];
  severityScore: number; // 1-10
}

export interface AyushPariksha {
  prakriti: string;
  vikriti: string;
  agni: string;
  koshtha: string;
  sara: string;
  satmya: string;
  aharaShakti: string;
  vyayamaShakti: string;
  viharaLifestyle: string[];
  nidanaFactors: string[];
}

export interface MedicalEntity {
  id: string;
  type: 'diagnosis' | 'medication' | 'lab_value' | 'procedure' | 'allergy';
  name: string;
  value?: string;
  unit?: string;
  referenceRange?: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  isAbnormal?: boolean;
  alertLevel?: 'normal' | 'caution' | 'critical';
  confidence: number;
  sourceDocId?: string;
}

export interface MedicalDocument {
  id: string;
  title: string;
  type: 'prescription' | 'lab_report' | 'discharge_summary' | 'imaging_scan';
  date: string;
  doctorName?: string;
  hospitalName?: string;
  originalFileName?: string;
  filePreviewUrl?: string;
  ocrExtractedText: string;
  entities: MedicalEntity[];
  abnormalCount: number;
  drugInteractionWarnings: string[];
  status: 'scanned' | 'processing' | 'verified';
}

export interface ClinicalHistorySession {
  sessionId: string;
  patient: PatientProfile;
  department: string;
  language: SupportedLanguage;
  mode: 'allopathic' | 'ayush';
  chiefComplaints: {
    symptom: string;
    duration: string;
    severity: 'Mild' | 'Moderate' | 'Severe';
  }[];
  socrates: SocratesHistory;
  ayush?: AyushPariksha;
  pastMedicalHistory: string[];
  pastSurgicalHistory: string[];
  currentMedications: {
    name: string;
    dose: string;
    frequency: string;
    duration: string;
  }[];
  drugAllergies: string[];
  foodAllergies: string[];
  familyHistory: string[];
  personalHistory: {
    smoking: string;
    alcohol: string;
    diet: string;
    sleep: string;
    bowelBladder: string;
  };
  reviewOfSystems: {
    system: string;
    findings: string[];
    isNormal: boolean;
  }[];
  redFlagAlerts: {
    symptom: string;
    severity: 'high' | 'critical';
    actionRequired: string;
  }[];
  documents: MedicalDocument[];
  urgency: TriageUrgency;
  physicianReadyDraft: {
    summaryEn: string;
    summaryHi: string;
    differentialImpressions: string[];
    suggestedInvestigations: string[];
    fhirBundleId: string;
    generatedAt: string;
  };
}

export type ActiveScreen = 
  | 'splash'          // 4-Second Introductory Kiosk Splash Screen
  | 'flowchart'       // Problem Breakdown & Flowchart
  | 'auth'            // Login / Signup (Aadhaar / ABHA / Mobile OTP)
  | 'consent'         // DPDP Act 2023 Audio Guided Consent
  | 'history_intake'  // Voice + Touch History Elicitation (SOCRATES / AYUSH)
  | 'doc_scanner'     // Prescription & Lab OCR Scan & Timeline
  | 'doctor_summary'; // Physician-Ready EMR & ABDM Push

// Backward compatibility types for legacy preview modules
export type AnimationPhase = 'assembling' | 'converged' | 'dna_ecg_active' | 'cinematic_loop';
export type CameraPreset = 'dolly_hero' | 'dna_focus' | 'ecg_horizon' | 'top_scanner' | 'free_orbit' | 'orbital_close' | 'top_isometric' | 'dynamic_tracking';
export type ColorTheme = 'cyan_emerald' | 'cyber_amethyst' | 'solar_biotech' | 'deep_monolith' | 'surgical_white_teal' | 'bioluminescent_violet' | 'monochrome_clinical';
export type LandingTheme = 'pearl_teal' | 'deep_slate' | 'cyber_monolith';
export type InteractiveElementId = 'hologram_vitals' | 'stethoscope' | 'brain_node' | 'health_meters' | 'none';

export interface VitalsData {
  heartRate: number;
  hrv: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  spo2: number;
  temperature: number;
  respiratoryRate: number;
  stressScore: number;
  ecgStatus: string;
}

export interface SymptomRecord {
  id: string;
  name: string;
  category: string;
  severity: string;
}

export interface InteractiveElementInfo {
  id: InteractiveElementId;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  metrics: { label: string; value: string; unit?: string; status?: 'optimal' | 'active' | 'synced' }[];
  clinicalSignificance: string;
  color: string;
  accentHex: number;
}

export interface EcosystemModule {
  id: string;
  title: string;
  badge: string;
  iconName: string;
  description: string;
  features: string[];
  metrics: { label: string; value: string };
  spec: string;
}

export interface ClinicalMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  comparison: string;
  description: string;
}

export interface DeploymentHospital {
  name: string;
  location: string;
  type: string;
  kiosksActive: number;
  patientsServed: string;
  uptime: string;
  lat: number;
  lng: number;
}

export interface LiveVitalsSimulation {
  heartRate: number;
  hrv: number;
  spo2: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  respiratoryRate: number;
  coreTemperature: number;
  cardiacOutput: number;
  neuralAlphaWave: number;
  cellularEnergyScore: number;
  triageGrade: string;
}
