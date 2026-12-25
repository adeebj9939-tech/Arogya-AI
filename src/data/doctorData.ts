import { DoctorProfile, AppointmentRecord, DEMO_PATIENTS } from '../types';

// ─── Mock Doctor Accounts ────────────────────────────────────────────────────
// Auth: Email + Password + OTP (2FA)
// These are demo credentials — displayed on login screen for judges.

export const MOCK_DOCTORS: DoctorProfile[] = [
  {
    id: 'DOC-001',
    employeeId: 'DOC-001',
    name: 'Dr. Rajesh Kumar Verma',
    email: 'rajesh.verma@arogya.pvt.ltd',
    password: 'demo123',
    specialty: 'Cardiology',
    department: 'Cardiology & Cardiac Surgery',
    qualifications: 'MBBS, MD (Cardiology), DM, FACC',
    experience: '18 years',
    mobile: '9876500001',
    isAvailable: true,
    availableFrom: '09:00',
    availableTo: '17:00',
    photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'DOC-002',
    employeeId: 'DOC-002',
    name: 'Dr. Anita Devi Sharma',
    email: 'anita.sharma@arogya.pvt.ltd',
    password: 'demo123',
    specialty: 'AYUSH',
    department: 'Integrative & AYUSH Medicine',
    qualifications: 'BAMS, MD (Ayurveda), PhD',
    experience: '14 years',
    mobile: '9876500002',
    isAvailable: false,
    unavailableReason: 'In Operation Theatre',
    availableFrom: '14:00',
    availableTo: '20:00',
    photoUrl: 'https://images.unsplash.com/photo-1594824813573-246434e33963?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'DOC-003',
    employeeId: 'DOC-003',
    name: 'Dr. Md. Tariq Anwar',
    email: 'tariq.anwar@arogya.pvt.ltd',
    password: 'demo123',
    specialty: 'General Medicine',
    department: 'General Medicine & OPD',
    qualifications: 'MBBS, MD (General Medicine)',
    experience: '9 years',
    mobile: '9876500003',
    isAvailable: true,
    availableFrom: '08:00',
    availableTo: '16:00',
    photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'DOC-004',
    employeeId: 'DOC-004',
    name: 'Dr. Priya Singh',
    email: 'priya.singh@arogya.pvt.ltd',
    password: 'demo123',
    specialty: 'Paediatrics',
    department: 'Paediatrics & Neonatology',
    qualifications: 'MBBS, DCH, MD (Paediatrics)',
    experience: '11 years',
    mobile: '9876500004',
    isAvailable: false,
    unavailableReason: 'Emergency Leave',
    availableFrom: '10:00',
    availableTo: '18:00',
    photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop',
  },
];

// ─── Mock Appointments (for demo patient data) ───────────────────────────────
export const MOCK_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'APT-001',
    patientId: 'PAT-001',
    patientName: 'Ramesh Kumar Singh',
    doctorId: 'DOC-001',
    scheduledAt: new Date().toISOString(),
    department: 'Cardiology & Cardiac Surgery',
    status: 'scheduled',
    chiefComplaint: 'Chest pain with exertion, palpitations since 3 days',
    urgency: 'priority',
  },
  {
    id: 'APT-002',
    patientId: 'PAT-002',
    patientName: 'Sunita Devi Prasad',
    doctorId: 'DOC-002',
    scheduledAt: new Date().toISOString(),
    department: 'Integrative & AYUSH Medicine',
    status: 'transferred',
    chiefComplaint: 'Digestive issues, bloating, loss of appetite for 2 weeks',
    urgency: 'routine',
    transferredToDoctorId: 'DOC-003',
    handoverNote: {
      id: 'HOV-001',
      fromDoctorId: 'DOC-002',
      fromDoctorName: 'Dr. Anita Devi Sharma',
      toDoctorId: 'DOC-003',
      toDoctorName: 'Dr. Md. Tariq Anwar',
      patientId: 'PAT-002',
      patientName: 'Sunita Devi Prasad',
      reason: 'Primary physician in Operation Theatre — scheduled unavailability',
      clinicalNotes: 'Patient presents with Pitta-dominant GI complaints. Suggest Avipattikar Churna and bland diet. Assess for H. pylori or GERD before prescribing NSAIDs.',
      consentVerified: true,
      consentMethod: 'pre-granted',
      timestamp: new Date().toISOString(),
    },
  },
  {
    id: 'APT-003',
    patientId: 'PAT-003',
    patientName: 'Arjun Yadav',
    doctorId: 'DOC-003',
    scheduledAt: new Date().toISOString(),
    department: 'General Medicine & OPD',
    status: 'in_progress',
    chiefComplaint: 'Fever 103°F, severe headache, myalgia for 5 days',
    urgency: 'priority',
  },
  {
    id: 'APT-004',
    patientId: 'PAT-004',
    patientName: 'Meena Kumari Devi',
    doctorId: 'DOC-001',
    scheduledAt: new Date().toISOString(),
    department: 'Cardiology & Cardiac Surgery',
    status: 'scheduled',
    chiefComplaint: 'Breathlessness on climbing stairs, pedal oedema',
    urgency: 'emergency',
  },
];

// ─── Doctor Auth Helper ───────────────────────────────────────────────────────
export function authenticateDoctor(
  email: string,
  password: string
): DoctorProfile | null {
  return (
    MOCK_DOCTORS.find(
      (d) =>
        d.email.toLowerCase() === email.toLowerCase() &&
        d.password === password
    ) ?? null
  );
}

// ─── Get Appointments for Doctor ─────────────────────────────────────────────
export function getDoctorAppointments(doctorId: string): AppointmentRecord[] {
  return MOCK_APPOINTMENTS.filter(
    (a) => a.doctorId === doctorId || a.transferredToDoctorId === doctorId
  );
}

// ─── Get Available Doctors (for handover) ────────────────────────────────────
export function getAvailableDoctors(excludeDoctorId: string): DoctorProfile[] {
  return MOCK_DOCTORS.filter(
    (d) => d.id !== excludeDoctorId && d.isAvailable
  );
}
