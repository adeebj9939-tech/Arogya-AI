import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  Firestore,
} from 'firebase/firestore';
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  Auth,
} from 'firebase/auth';
import { PatientProfile, ClinicalHistorySession } from '../types';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
export const auth: Auth = getAuth(app);

// Initialize Firestore with specific database ID from config if present
export const db: Firestore = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

let confirmationResultRef: ConfirmationResult | null = null;
let recaptchaVerifierRef: RecaptchaVerifier | null = null;

// Send Real SMS to Mobile Phone via Firebase Google Carrier Auth
export async function sendFirebasePhoneOtp(
  phoneNumber: string,
  containerId: string = 'recaptcha-container'
): Promise<{ success: boolean; error?: string }> {
  try {
    const cleanDigits = phoneNumber.replace(/\D/g, '');
    const fullNumber = cleanDigits.startsWith('91') && cleanDigits.length === 12
      ? `+${cleanDigits}`
      : `+91${cleanDigits.slice(-10)}`;

    if (!recaptchaVerifierRef) {
      recaptchaVerifierRef = new RecaptchaVerifier(auth, containerId, {
        size: 'invisible',
        callback: () => {
          console.log('[Firebase Recaptcha] Verified for SMS dispatch');
        },
      });
    }

    confirmationResultRef = await signInWithPhoneNumber(auth, fullNumber, recaptchaVerifierRef);
    console.log(`[Firebase Phone Auth] Real SMS dispatched to ${fullNumber}`);
    return { success: true };
  } catch (err: any) {
    console.warn('[Firebase Phone Auth Warning]', err);
    if (recaptchaVerifierRef) {
      try {
        recaptchaVerifierRef.clear();
      } catch (e) {}
      recaptchaVerifierRef = null;
    }
    return { success: false, error: err.message || 'Firebase SMS dispatch error' };
  }
}

// Verify Firebase Phone Auth OTP
export async function verifyFirebasePhoneOtp(code: string): Promise<{ success: boolean; error?: string }> {
  try {
    if (!confirmationResultRef) {
      return { success: false, error: 'No active Firebase SMS session found' };
    }
    await confirmationResultRef.confirm(code);
    return { success: true };
  } catch (err: any) {
    console.warn('[Firebase OTP Verify Warning]', err);
    return { success: false, error: err.message || 'Invalid OTP code entered' };
  }
}

// Local Cache Storage Key
const LOCAL_STORAGE_PATIENTS_KEY = 'arogya_registered_patients';
const LOCAL_STORAGE_ACTIVE_PATIENT_KEY = 'arogya_active_patient';

export function getLocalPatientsCache(): PatientProfile[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_PATIENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePatientToLocalCache(patient: PatientProfile): void {
  try {
    const existing = getLocalPatientsCache();
    const filtered = existing.filter(p => p.id !== patient.id && p.mobile !== patient.mobile);
    const updated = [patient, ...filtered];
    localStorage.setItem(LOCAL_STORAGE_PATIENTS_KEY, JSON.stringify(updated));
    localStorage.setItem(LOCAL_STORAGE_ACTIVE_PATIENT_KEY, JSON.stringify(patient));
  } catch (err) {
    console.warn('LocalStorage save warning:', err);
  }
}

export function getActivePatientFromCache(): PatientProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_ACTIVE_PATIENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Save or Update Patient in Firestore & Local Cache
export async function savePatientToFirestore(patient: PatientProfile): Promise<void> {
  savePatientToLocalCache(patient);
  try {
    const patientRef = doc(db, 'patients', patient.id);
    await setDoc(patientRef, {
      ...patient,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    console.log('[Firestore] Patient saved successfully:', patient.name, patient.id);
  } catch (error) {
    console.warn('Firestore savePatient warning:', error);
  }
}

// Find Patient by Mobile Number
export async function findPatientByMobile(mobile: string): Promise<PatientProfile | null> {
  const cleanMobile = mobile.replace(/\D/g, '');
  
  // 1. Check Local Cache first
  const localList = getLocalPatientsCache();
  const localMatch = localList.find(p => p.mobile.replace(/\D/g, '') === cleanMobile);
  if (localMatch) return localMatch;

  // 2. Query Firestore
  try {
    const q = query(collection(db, 'patients'), where('mobile', '==', cleanMobile));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const data = snapshot.docs[0].data() as PatientProfile;
      savePatientToLocalCache(data);
      return data;
    }
    return null;
  } catch (error) {
    console.warn('Firestore findPatientByMobile warning:', error);
    return null;
  }
}

// Find Patient by Aadhaar Number
export async function findPatientByAadhaar(aadhaar: string): Promise<PatientProfile | null> {
  const cleanAadhaar = aadhaar.replace(/\D/g, '');
  
  // 1. Check Local Cache
  const localList = getLocalPatientsCache();
  const localMatch = localList.find(p => p.aadhaarNumber && p.aadhaarNumber.replace(/\D/g, '') === cleanAadhaar);
  if (localMatch) return localMatch;

  // 2. Query Firestore
  try {
    const allSnapshot = await getDocs(collection(db, 'patients'));
    for (const docSnap of allSnapshot.docs) {
      const data = docSnap.data() as PatientProfile;
      if (data.aadhaarNumber && data.aadhaarNumber.replace(/\D/g, '') === cleanAadhaar) {
        savePatientToLocalCache(data);
        return data;
      }
    }
    return null;
  } catch (error) {
    console.warn('Firestore findPatientByAadhaar warning:', error);
    return null;
  }
}

// Find Patient by ABHA ID or PHR Address
export async function findPatientByAbha(abhaQuery: string): Promise<PatientProfile | null> {
  const trimmed = abhaQuery.trim().toLowerCase();
  
  // 1. Check Local Cache
  const localList = getLocalPatientsCache();
  const localMatch = localList.find(p => 
    (p.abhaId && p.abhaId.toLowerCase().replace(/\s|-/g, '') === trimmed.replace(/\s|-/g, '')) ||
    (p.abhaAddress && p.abhaAddress.toLowerCase() === trimmed)
  );
  if (localMatch) return localMatch;

  // 2. Query Firestore
  try {
    const allSnapshot = await getDocs(collection(db, 'patients'));
    for (const docSnap of allSnapshot.docs) {
      const data = docSnap.data() as PatientProfile;
      if (
        (data.abhaId && data.abhaId.toLowerCase().replace(/\s|-/g, '') === trimmed.replace(/\s|-/g, '')) ||
        (data.abhaAddress && data.abhaAddress.toLowerCase() === trimmed)
      ) {
        savePatientToLocalCache(data);
        return data;
      }
    }
    return null;
  } catch (error) {
    console.warn('Firestore findPatientByAbha warning:', error);
    return null;
  }
}

// Universal Find by Name + Identifier
export async function findPatientByNameAndIdentifier(
  name: string,
  identifierType: 'mobile' | 'aadhaar' | 'abha',
  identifierValue: string
): Promise<PatientProfile | null> {
  const cleanName = name.trim().toLowerCase();
  
  // Try finding by identifier first
  let match: PatientProfile | null = null;
  if (identifierType === 'mobile') {
    match = await findPatientByMobile(identifierValue);
  } else if (identifierType === 'aadhaar') {
    match = await findPatientByAadhaar(identifierValue);
  } else if (identifierType === 'abha') {
    match = await findPatientByAbha(identifierValue);
  }

  // If match found, optionally update name if patient provided full name
  if (match) {
    if (cleanName && match.name.toLowerCase() !== cleanName) {
      // Keep existing record, ensure name is synchronized if updated
      match.name = name.trim();
      savePatientToLocalCache(match);
    }
    return match;
  }

  return null;
}

// Log OTP Dispatch for Audit
export async function logOtpToFirestore(mobile: string, authMethod: string, code: string): Promise<void> {
  try {
    await addDoc(collection(db, 'otp_logs'), {
      mobile,
      authMethod,
      timestamp: new Date().toISOString(),
      status: 'DISPATCHED_TO_DEVICE',
    });
  } catch (error) {
    console.warn('Firestore logOtp warning:', error);
  }
}

// Save Clinical Intake Session to Firestore
export async function saveClinicalSessionToFirestore(session: ClinicalHistorySession): Promise<void> {
  try {
    const sessionRef = doc(db, 'clinical_sessions', session.sessionId);
    await setDoc(sessionRef, {
      ...session,
      savedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (error) {
    console.warn('Firestore saveClinicalSession warning:', error);
  }
}

// ----------------------------------------------------
// 9 KEY FEATURES FIRESTORE PERSISTENCE HELPERS
// ----------------------------------------------------

export async function saveFeatureRecord(collectionName: string, id: string, data: any): Promise<boolean> {
  try {
    const docRef = doc(db, collectionName, id);
    await setDoc(docRef, {
      ...data,
      syncedToFirebase: true,
      timestamp: new Date().toISOString(),
    }, { merge: true });
    return true;
  } catch (err) {
    console.warn(`Firestore saveFeatureRecord (${collectionName}) warning:`, err);
    return false;
  }
}

export async function getFeatureRecords(collectionName: string, maxLimit: number = 20): Promise<any[]> {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() })).slice(0, maxLimit);
  } catch (err) {
    console.warn(`Firestore getFeatureRecords (${collectionName}) warning:`, err);
    return [];
  }
}


// Save Medical OCR Document to Firestore
export async function saveOcrDocumentToFirestore(document: any): Promise<void> {
  try {
    const docRef = doc(db, 'ocr_documents', document.id || `DOC-${Date.now()}`);
    await setDoc(docRef, {
      ...document,
      savedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (error) {
    console.warn('Firestore saveOcrDocument warning:', error);
  }
}

// Save DPDP 2023 Consent and Audit Record to Firestore
export async function saveDpdpConsentToFirestore(record: {
  patientId: string;
  patientName?: string;
  purpose: string;
  consentGranted: boolean;
  timestamp: string;
  abdmConsentArtifactId?: string;
}): Promise<void> {
  try {
    await addDoc(collection(db, 'dpdp_consent_logs'), {
      ...record,
      complianceVersion: 'DPDP-ACT-2023-V1.4',
      recordedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('Firestore saveDpdpConsent warning:', error);
  }
}

// Fetch all clinical sessions for a patient
export async function getPatientClinicalSessions(patientId: string): Promise<ClinicalHistorySession[]> {
  try {
    const q = query(collection(db, 'clinical_sessions'), where('patient.id', '==', patientId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(d => d.data() as ClinicalHistorySession);
  } catch (error) {
    console.warn('Firestore getPatientClinicalSessions warning:', error);
    return [];
  }
}

