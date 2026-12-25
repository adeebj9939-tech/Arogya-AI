import { LanguageInfo, PatientProfile, MedicalDocument, ClinicalHistorySession } from '../types';

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  // Bihar Regional Languages
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी (Bhojpuri)', voiceCode: 'hi-IN' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली (Maithili)', voiceCode: 'hi-IN' },
  { code: 'mag', name: 'Magahi', nativeName: 'मगही (Magahi)', voiceCode: 'hi-IN' },
  { code: 'ang', name: 'Angika', nativeName: 'अंगिका (Angika)', voiceCode: 'hi-IN' },
  { code: 'baj', name: 'Bajjika', nativeName: 'बज्जिका (Bajjika)', voiceCode: 'hi-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी (Hindi)', voiceCode: 'hi-IN' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو (Urdu)', voiceCode: 'ur-IN' },
  // Pan-Indian Languages
  { code: 'en', name: 'English', nativeName: 'English', voiceCode: 'en-IN' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা (Bengali)', voiceCode: 'bn-IN' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ (Odia)', voiceCode: 'or-IN' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ (Punjabi)', voiceCode: 'pa-IN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी (Marathi)', voiceCode: 'mr-IN' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી (Gujarati)', voiceCode: 'gu-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు (Telugu)', voiceCode: 'te-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ் (Tamil)', voiceCode: 'ta-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ (Kannada)', voiceCode: 'kn-IN' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം (Malayalam)', voiceCode: 'ml-IN' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া (Assamese)', voiceCode: 'as-IN' },
];

export const DEMO_PATIENTS: PatientProfile[] = [
  {
    id: 'PAT-90821',
    name: 'Rajesh Kumar Verma',
    age: 52,
    gender: 'Male',
    mobile: '9876543210',
    aadhaarNumber: '7829-4512-8903',
    abhaId: '91-4589-2041-8890',
    abhaAddress: 'rajesh.verma@abdm',
    bloodGroup: 'B+',
    address: 'Flat 402, Shanti Vihar, Civil Lines',
    district: 'Varanasi',
    state: 'Uttar Pradesh',
    pincode: '221002',
    emergencyContact: {
      name: 'Sunita Verma (Wife)',
      relation: 'Spouse',
      phone: '9876501234',
    },
    abdmLinked: true,
    consentGranted: true,
    consentTimestamp: '2026-08-22T08:30:00Z',
  },
  {
    id: 'PAT-65412',
    name: 'Anita Devi Sharma',
    age: 44,
    gender: 'Female',
    mobile: '9123456780',
    aadhaarNumber: '4512-8903-7829',
    abhaId: '91-8821-3940-1256',
    abhaAddress: 'anita.sharma@abdm',
    bloodGroup: 'O+',
    address: 'House No 12, Main Bazar, Gandhinagar',
    district: 'Patna',
    state: 'Bihar',
    pincode: '800001',
    emergencyContact: {
      name: 'Ramesh Sharma (Husband)',
      relation: 'Spouse',
      phone: '9123400000',
    },
    abdmLinked: true,
    consentGranted: true,
    consentTimestamp: '2026-08-22T09:15:00Z',
  },
  {
    id: 'PAT-33219',
    name: 'Mohammed Arshad Khan',
    age: 63,
    gender: 'Male',
    mobile: '9988776655',
    aadhaarNumber: '3210-9874-5612',
    abhaId: '91-3341-9982-6712',
    abhaAddress: 'arshad.khan@abdm',
    bloodGroup: 'A+',
    address: 'Near Old Jamia Masjid, Charminar',
    district: 'Hyderabad',
    state: 'Telangana',
    pincode: '500002',
    emergencyContact: {
      name: 'Faizan Khan (Son)',
      relation: 'Son',
      phone: '9988770011',
    },
    abdmLinked: true,
    consentGranted: false,
  },
];

export const INITIAL_MOCK_DOCUMENTS: MedicalDocument[] = [
  {
    id: 'DOC-001',
    title: 'Dr. Sengupta Clinic - Handwritten Prescription',
    type: 'prescription',
    date: '2026-05-14',
    doctorName: 'Dr. A. K. Sengupta (MD, DM Cardiology)',
    hospitalName: 'Apollo City Clinic, Varanasi',
    originalFileName: 'rx_may_2026_sengupta.jpg',
    ocrExtractedText: `Rx:
1. Tab Telmisartan 40mg - 1 OD (Morning after breakfast)
2. Tab Metformin SR 500mg - 1 BD (After meals)
3. Tab Atorvastatin 20mg - 1 HS (Night)
4. Syp Sucralfate 10ml - TDS
Adv: Fasting lipid profile, HbA1c, Serum Creatinine after 3 months.
BP: 146/92 mmHg, PR: 82/min. Restrict salt and sugar.`,
    entities: [
      { id: 'e1', type: 'medication', name: 'Telmisartan', dosage: '40mg', frequency: 'Once Daily (Morning)', confidence: 0.98 },
      { id: 'e2', type: 'medication', name: 'Metformin SR', dosage: '500mg', frequency: 'Twice Daily (After meals)', confidence: 0.97 },
      { id: 'e3', type: 'medication', name: 'Atorvastatin', dosage: '20mg', frequency: 'Once Daily (Night)', confidence: 0.96 },
      { id: 'e4', type: 'diagnosis', name: 'Essential Hypertension (Stage-1)', confidence: 0.92 },
      { id: 'e5', type: 'diagnosis', name: 'Type 2 Diabetes Mellitus', confidence: 0.94 },
    ],
    abnormalCount: 0,
    drugInteractionWarnings: [],
    status: 'verified',
  },
  {
    id: 'DOC-002',
    title: 'SRL Diagnostic Comprehensive Blood Panel',
    type: 'lab_report',
    date: '2026-07-28',
    doctorName: 'Dr. Preeti Bajaj (MD Pathologist)',
    hospitalName: 'SRL Diagnostics Central Lab',
    originalFileName: 'srl_biochem_panel_july2026.pdf',
    ocrExtractedText: `BIOCHEMISTRY & METABOLIC REPORT:
• HbA1c (Glycosylated Hemoglobin): 9.2 % [Ref: 4.0 - 5.6 %] *** CRITICAL HIGH ***
• Fasting Blood Sugar: 218 mg/dL [Ref: 70 - 100 mg/dL] *** HIGH ***
• Post-Prandial Blood Sugar: 310 mg/dL [Ref: < 140 mg/dL] *** CRITICAL HIGH ***
• Serum Creatinine: 1.48 mg/dL [Ref: 0.7 - 1.2 mg/dL] * ELEVATED *
• eGFR: 54 mL/min/1.73m2 (Mild to Moderate reduction in renal reserve)
• Serum Uric Acid: 7.8 mg/dL [Ref: 3.5 - 7.2 mg/dL] * HIGH *
• Total Cholesterol: 242 mg/dL [Ref: < 200 mg/dL]
• Serum Triglycerides: 285 mg/dL [Ref: < 150 mg/dL] *** HIGH ***`,
    entities: [
      { id: 'e6', type: 'lab_value', name: 'HbA1c', value: '9.2', unit: '%', referenceRange: '4.0 - 5.6', isAbnormal: true, alertLevel: 'critical', confidence: 0.99 },
      { id: 'e7', type: 'lab_value', name: 'Fasting Blood Glucose', value: '218', unit: 'mg/dL', referenceRange: '70 - 100', isAbnormal: true, alertLevel: 'critical', confidence: 0.99 },
      { id: 'e8', type: 'lab_value', name: 'Serum Creatinine', value: '1.48', unit: 'mg/dL', referenceRange: '0.7 - 1.2', isAbnormal: true, alertLevel: 'caution', confidence: 0.98 },
      { id: 'e9', type: 'lab_value', name: 'Serum Triglycerides', value: '285', unit: 'mg/dL', referenceRange: '< 150', isAbnormal: true, alertLevel: 'caution', confidence: 0.97 },
    ],
    abnormalCount: 4,
    drugInteractionWarnings: [
      '⚠️ Elevated Creatinine (1.48 mg/dL) warrants Metformin dose adjustment / renal review before prescribing NSAIDs.',
    ],
    status: 'verified',
  },
  {
    id: 'DOC-003',
    title: 'District Hospital Discharge Summary (Acute Gastroenteritis)',
    type: 'discharge_summary',
    date: '2025-11-19',
    doctorName: 'Dr. Vivek Pathak (MS Surgery)',
    hospitalName: 'Pandit Deendayal Upadhyaya Govt Hospital',
    originalFileName: 'discharge_summary_dh_nov2025.pdf',
    ocrExtractedText: `DISCHARGE SUMMARY:
Diagnosis: Acute Diarrheal Disease with Moderate Dehydration.
Management: IV Normal Saline, IV Pantoprazole, IV Ondansetron, Oral ORS and Probiotics.
Hospital Stay: 2 Days. Discharged hemodynamically stable.
Allergies noted: Severe rash with Ciprofloxacin (Fluoroquinolones).`,
    entities: [
      { id: 'e10', type: 'allergy', name: 'Ciprofloxacin / Fluoroquinolones (Causes Severe Skin Rash)', alertLevel: 'critical', confidence: 0.99 },
      { id: 'e11', type: 'diagnosis', name: 'Prior Acute Gastroenteritis (Nov 2025)', confidence: 0.95 },
    ],
    abnormalCount: 1,
    drugInteractionWarnings: [
      '⛔ ALLERGY ALERT: Patient has documented hypersensitivity to Ciprofloxacin (Fluoroquinolone class).',
    ],
    status: 'verified',
  },
];

export const PROBLEM_BREAKDOWN = {
  title: 'The Indian Hospital OPD Crisis & The MediKiosk Solution',
  coreIssue: {
    headline: 'Average OPD Consultation: Only 2.0 to 2.5 Minutes per Patient',
    stat: '4,000 – 10,000 Patients / Day in Govt Apex Hospitals',
    explanation:
      'In India\'s high-density government hospitals, physicians face extreme time scarcity. In under 3 minutes, a doctor must manually question the patient, read crumpled handwritten physical slips, perform physical examination, make a diagnosis, counsel, and write prescriptions. This causes missed comorbidities, repeat questioning, and diagnostic errors.',
  },
  ayushBottleneck: {
    headline: 'AYUSH / Ayurvedic History Bottleneck',
    explanation:
      'Ayurvedic clinical assessment requires thorough Dashavidha Pariksha (Prakriti, Vikriti, Agni, Koshtha, Ahara-Vihara). Doing this manually in a 2-minute OPD is mathematically impossible, forcing practitioners to abbreviate the foundational philosophy of Ayurvedic personalized medicine.',
  },
  recordsFragmentation: {
    headline: 'Unstructured Physical Paper Trails',
    explanation:
      'Patients carry folders full of mismatched, handwritten prescriptions, laboratory slips, and ultrasound reports. Doctors waste up to 40% of consultation time deciphering cursive handwriting and sorting dates.',
  },
  theSolution: {
    name: 'MediKiosk / Arogya AI Kiosk Platform',
    mission:
      'A self-service multimodal AI clinical intake and document scanner situated right in the OPD waiting hall. Before entering the consultation room, the patient speaks or taps their history, scans prior papers, and generates a structured, verified, physician-ready draft linked to ABHA.',
  },
};

export const FLOWCHART_STEPS = [
  {
    step: '1',
    title: 'Fast Identity & ABHA Verification',
    sub: 'Aadhaar / ABHA ID / Mobile OTP + DPDP Act 2023 Audio Consent',
    desc: 'Patient verifies identity via ABHA card QR, Aadhaar OTP, or 10-digit mobile number in their preferred native Indian language. Audio explanation grants DPDP-compliant consent.',
    icon: 'ShieldCheck',
    color: 'emerald',
  },
  {
    step: '2',
    title: 'Multimodal History Intake Engine',
    sub: 'Voice + Touch Guided Interview (SOCRATES + AYUSH Mode)',
    desc: 'Adaptive conversational AI interviews the patient in Hindi, Tamil, Telugu, Bengali, etc. Probes chief complaints using clinical ontology and flags acute emergency red-flags.',
    icon: 'Mic',
    color: 'cyan',
  },
  {
    step: '3',
    title: 'Physical Medical Document OCR',
    sub: 'Digitizes Handwritten Rx, Lab Reports & Timelines',
    desc: 'High-speed OCR scanner deciphers handwritten prescriptions, extracts diagnostic values, highlights out-of-range lab anomalies (e.g. HbA1c 9.2%), and warns of drug allergies.',
    icon: 'FileScan',
    color: 'indigo',
  },
  {
    step: '4',
    title: 'AI Synthesis & ABDM/FHIR Bridge',
    sub: 'Bilingual Structured Summary + Real-Time EMR Link',
    desc: 'Conversational history and digitized papers merge into a standardized FHIR JSON bundle pushed instantaneously to the hospital\'s EMR / HIS system.',
    icon: 'Network',
    color: 'amber',
  },
  {
    step: '5',
    title: 'Physician-Ready EMR Summary Screen',
    sub: 'Doctor Reviews Complete History in 15 Seconds',
    desc: 'When the patient walks in, the physician\'s screen displays a structured clinical draft. The doctor reviews, edits, and devotes the full consultation to examination and care.',
    icon: 'Stethoscope',
    color: 'teal',
  },
];

export const INITIAL_CLINICAL_SESSION: ClinicalHistorySession = {
  sessionId: 'SES-2026-0822-0941',
  patient: DEMO_PATIENTS[0],
  department: 'General Medicine & Cardiology OPD',
  language: 'hi',
  mode: 'allopathic',
  chiefComplaints: [
    { symptom: 'Retrosternal Chest Heaviness & Palpitations on Exertion', duration: '3 Weeks (Worsening)', severity: 'Severe' },
    { symptom: 'Excessive Thirst, Polyuria & Bilateral Pedal Edema', duration: '1.5 Months', severity: 'Moderate' },
    { symptom: 'Early Morning Fatigue & Mild Breathlessness climbing stairs', duration: '2 Weeks', severity: 'Moderate' },
  ],
  socrates: {
    site: 'Central Retrosternal area, radiates to left shoulder and jaw',
    onset: 'Gradual over 3 weeks, aggravated after walking 200 meters or climbing 1 flight of stairs',
    character: 'Dull pressure, squeezing/constricting sensation (tight band around chest)',
    radiation: 'Radiates to left inner arm and left angle of mandible',
    associations: ['Diaphoresis (Profuse Cold Sweats)', 'Exertional Dyspnea (NYHA Class-II)', 'Post-prandial heaviness'],
    timing: 'Lasts 3 to 7 minutes per episode, resolves with rest',
    exacerbatingFactors: ['Fast Walking / Stair Climbing', 'Heavy Fatty Meals', 'Mental Stress / Anxiety'],
    relievingFactors: ['Rest in Sitting Position', 'Sublingual Sorbitrate (occasional)'],
    severityScore: 7,
  },
  ayush: {
    prakriti: 'Vata-Pitta',
    vikriti: 'Pitta-Vata Prakopa with Rasa-Vaha Srotas Dushti',
    agni: 'Vishamagni (Irregular digestive fire with Amlapitta & bloating)',
    koshtha: 'Krura (Constipation with dry hard stools)',
    sara: 'Madhyama',
    satmya: 'Dvi-Rasa (Predominant Lavan and Amla intake)',
    aharaShakti: 'Madhyama',
    vyayamaShakti: 'Avara (Sedentary desk job with zero physical workout)',
    viharaLifestyle: ['Late night sleeping (after 1 AM)', 'Irregular meal timings', 'High occupational stress in retail trade'],
    nidanaFactors: ['Ati-Lavana Ahara', 'Diwaswapna (Afternoon sleeping)', 'Chinta & Shoka (Chronic stress)'],
  },
  pastMedicalHistory: [
    'Essential Hypertension (Diagnosed 2021, on Telmisartan 40mg)',
    'Type 2 Diabetes Mellitus (Diagnosed 2023, Poor Glycemic Control)',
    'Dyslipidemia with Hypertriglyceridemia',
  ],
  pastSurgicalHistory: ['No major surgeries. Appendectomy in 2008 (uneventful).'],
  currentMedications: [
    { name: 'Tab Telmisartan', dose: '40 mg', frequency: '1-0-0 (Morning)', duration: '3 Years' },
    { name: 'Tab Metformin SR', dose: '500 mg', frequency: '1-0-1 (After meals)', duration: '2 Years' },
    { name: 'Tab Atorvastatin', dose: '20 mg', frequency: '0-0-1 (Night)', duration: '1 Year' },
  ],
  drugAllergies: ['Ciprofloxacin (Causes severe urticaria / erythema multiforme)'],
  foodAllergies: ['Brinjal / Eggplant (Mild oral pruritus)'],
  familyHistory: [
    'Father: Suffered Myocardial Infarction at age 56, Demised at 64',
    'Mother: Known Diabetic and Hypertensive, living (age 78)',
    'Brother (age 48): Diagnosed with CAD and Stented in 2024',
  ],
  personalHistory: {
    smoking: 'Former (Quit 5 years ago, prior 10 pack-years)',
    alcohol: 'Occasional (Socially 1-2 times a month)',
    diet: 'Vegetarian with high carbohydrate and fried snack intake',
    sleep: 'Disturbed (Awakens 2-3 times per night with dry mouth and nocturia)',
    bowelBladder: 'Constipated (Hard stools every 2 days, Nocturia x 3 times)',
  },
  reviewOfSystems: [
    { system: 'Cardiovascular', findings: ['Exertional Angina', 'Palpitations', 'No orthopnea or PND'], isNormal: false },
    { system: 'Respiratory', findings: ['Exertional Dyspnea (Grade 2)', 'No chronic cough or hemoptysis'], isNormal: false },
    { system: 'Endocrine / Metabolic', findings: ['Polyuria', 'Polydipsia', 'Unintentional weight loss of 3kg'], isNormal: false },
    { system: 'Gastrointestinal', findings: ['Occasional retrosternal heartburn (Amlapitta)', 'Constipation'], isNormal: false },
    { system: 'Neurological', findings: ['Mild distal tingling/burning feet paresthesia (Diabetic Neuropathy)'], isNormal: false },
    { system: 'Musculoskeletal', findings: ['No joint swelling or deformity'], isNormal: true },
  ],
  redFlagAlerts: [
    {
      symptom: 'Angina Pectoris with Positive Family CAD History',
      severity: 'high',
      actionRequired: 'Order Immediate Resting 12-Lead ECG + Cardiac Troponin-I. Expedite priority physician review.',
    },
    {
      symptom: 'Severe Uncontrolled Glycemia (HbA1c 9.2%, Fasting 218 mg/dL)',
      severity: 'high',
      actionRequired: 'Screen for early diabetic nephropathy & optimize oral hypoglycemics / basal insulin.',
    },
  ],
  documents: INITIAL_MOCK_DOCUMENTS,
  urgency: 'priority',
  physicianReadyDraft: {
    summaryEn: `PATIENT CLINICAL SUMMARY (MediKiosk Intake Draft):
52-year-old male with known HTN (3 yrs) and T2DM (2 yrs) presents with a 3-week history of worsening retrosternal squeezing chest heaviness radiating to left arm/jaw on exertion, resolving with rest. Associated with diaphoresis and exertional dyspnea (NYHA-II). 
Recent labs (July 2026 SRL) reveal severe glycemic decompensation (HbA1c 9.2%, FBS 218 mg/dL) and mild renal impairment (Serum Creatinine 1.48 mg/dL). Strong family history of premature CAD (Father MI at 56, Brother stented at 48).
Documented Allergy: Ciprofloxacin (Severe urticarial rash).
Current Rx: Telmisartan 40mg OD, Metformin SR 500mg BD, Atorvastatin 20mg HS.`,
    summaryHi: `मरीज का संक्षिप्त नैदानिक सारांश (MediKiosk ड्राफ्ट):
52 वर्षीय पुरुष, जो 3 वर्षों से उच्च रक्तचाप और 2 वर्षों से टाइप 2 मधुमेह से पीड़ित हैं, पिछले 3 हफ्तों से चलने पर सीने के बीच में भारीपन/दबाव और बाएं कंधे व जबड़े में दर्द की शिकायत लेकर आए हैं। आराम करने पर 5-7 मिनट में राहत मिलती है। 
हालिया लैब रिपोर्ट (जुलाई 2026) में गंभीर अनियंत्रित शुगर (HbA1c 9.2%, फास्टिंग 218 mg/dL) और सीरम क्रिएटिनिन (1.48 mg/dL) दर्ज है। परिवार में समय से पहले दिल के दौरे का इतिहास है।
दवा एलर्जी: सिप्रोफ्लोक्सासिन (चकत्ते/रैश)।`,
    differentialImpressions: [
      '1. Coronary Artery Disease: Chronic Stable Angina (High Probability, Rule out Unstable Angina / NSTEMI)',
      '2. Poorly Controlled Type 2 Diabetes Mellitus with Early Diabetic Nephropathy / Peripheral Neuropathy',
      '3. Essential Hypertension (Uncontrolled, Stage-1)',
      '4. Mixed Atherogenic Dyslipidemia',
    ],
    suggestedInvestigations: [
      '• 12-Lead Resting Electrocardiogram (ECG) - Immediate',
      '• High-Sensitivity Cardiac Troponin-I (hs-cTnI)',
      '• Transthoracic 2D-Echocardiography (Assess LV EF and RWMA)',
      '• Urine Albumin-to-Creatinine Ratio (UACR)',
      '• Treadmill Stress Test (TMT) / CT Coronary Angiography (post-stabilization)',
    ],
    fhirBundleId: 'urn:uuid:abdm-fhir-bundle-90821-2026-0822',
    generatedAt: '2026-08-22T09:42:15+05:30',
  },
};
