# Arogya AI Kiosk (आरोग्य एआई कियोस्क)
### Autonomous Multimodal Clinical Triage, AYUSH Diagnostics & ABDM/FHIR Gateway for Bharat

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8.svg)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000.svg)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_Flash-2.5-orange.svg)](https://deepmind.google/technologies/gemini/)
[![ABDM Compliant](https://img.shields.io/badge/ABDM-M1%20%7C%20M2%20%7C%20M3-green.svg)](https://abdm.gov.in/)
[![FHIR R4](https://img.shields.io/badge/HL7_FHIR-R4-firebrick.svg)](https://hl7.org/fhir/)
[![DPDP Act 2023](https://img.shields.io/badge/DPDPA_2023-Section_6_Compliant-purple.svg)](https://www.meity.gov.in/)

---

## 📌 Executive Summary & Project Vision

**Arogya AI Kiosk** is a next-generation, high-performance, clinical-grade triage and telemedicine terminal engineered specifically for **rural Primary Health Centres (PHCs), Community Health Centres (CHCs), Sub-District Hospitals (SDHs), and overcrowded District Outpatient Departments (OPDs)** across India.

In resource-constrained public healthcare settings where doctor-to-patient ratios often exceed 1:11,000 and physician consultation time is constrained to under 2 minutes per patient, Arogya AI Kiosk bridges the critical intake gap by autonomously collecting comprehensive medical histories, executing multimodal symptom analysis in **18 Indian regional languages and rural dialects**, screening for life-threatening emergency red-flags, extracting prescription data via computer vision, computing Ayurvedic *Ashtavidha Pariksha* profiles, and producing a structured **15-Second SBAR Physician Handover Slip** linked directly to the patient's **Ayushman Bharat Health Account (ABHA)**.

---

## 🏗️ System Architecture

```
                                    +-------------------------------------------------------------+
                                    |                 PATIENT INTERACTION LAYER                   |
                                    |  - 18 Indian Languages & Dialects (Bhojpuri, Maithili, etc) |
                                    |  - 2D Tactile Anatomical Body Locus Selector                |
                                    |  - High-Fidelity Web Audio Sound Engine (8-bit to Synth)    |
                                    |  - WebGL 3D Interactive Medical Anatomy Canvas              |
                                    +------------------------------+------------------------------+
                                                                   |
                                                                   v
+------------------------------------------------------------------+------------------------------------------------------------------+
|                                                      REACT 18+ FRONTEND CLIENT                                                      |
|                                                                                                                                     |
|  [Auth & ABHA Portal]   [Multimodal Dual-Input]   [Adaptive Questions]   [Emergency Triage]   [AYUSH Mode & Ashtavidha]             |
|  - Mobile/Aadhaar/ABHA  - 2D Canvas Coordinates   - SOCRATES Inquiries   - ESI-1/2 Red Flags  - V-P-K Tridosha Scoring              |
|  - OTP Verification     - Continuous Speech Rec   - Dynamic Branching    - 108 GPS Dispatch   - Pathya-Apathya Rx                   |
|                                                                                                                                     |
|  [Medicine OCR & NER]   [Medical Timeline]        [Physician Summary]    [ABDM & FHIR R4]     [DPDP Act Privacy]                    |
|  - Rx Vision Scanner    - Longitudinal Records    - 15s SBAR Format      - JSON Bundle Export - Sec 6 Consent Artifacts             |
|  - Interaction Matrix   - Vitals Trajectory       - SOAP Notes & QR Code - HIP/HIU Gateway    - 1-Click Revocation Log              |
+------------------------------------------------------------------+------------------------------------------------------------------+
                                                                   |
                                                      HTTP REST / SSE Streams
                                                                   |
                                                                   v
+------------------------------------------------------------------+------------------------------------------------------------------+
|                                                  NODE.JS / EXPRESS BACKEND SERVER                                                   |
|                                                                                                                                     |
|  [/api/auth/*]          [/api/kiosk/*]            [/api/ai/diagnose]     [/api/abdm/*]        [/api/consent/*]                      |
|  - OTP & ABHA Session   - Clinical State Sync     - Google GenAI SDK     - FHIR Bundle Build  - DPDP Consent Logs                   |
|  - Patient DB Cache     - Triage Score Compute    - Gemini Flash Server  - Milestone 1, 2, 3  - SHA-256 Audit Trail                 |
+------------------------------------+-----------------------------+------------------------------------+-----------------------------+
                                     |                             |                                    |
                                     v                             v                                    v
                   +-----------------+---+         +---------------+---------------+         +----------+--------------------------+
                   |  FIREBASE CLOUD     |         |  GOOGLE GEMINI AI ENGINE      |         |  NATIONAL HEALTH STACK (ABDM)       |
                   |  FIRESTORE & AUTH   |         |  - Server-Side GenAI SDK      |         |  - ABHA Address & Card Generator    |
                   |  - Patient Profiles |         |  - Structured JSON Output     |         |  - HL7 FHIR R4 Milestone Bundles    |
                   |  - Clinical Records |         |  - Multilingual Translation   |         |  - 108 Emergency Ambulance GPS      |
                   |  - OCR Documents    |         |  - Differential Probabilities |         |  - MeitY Empanelled Cloud Storage   |
                   +---------------------+         +-------------------------------+         +-------------------------------------+
```

---

## 🛠️ Complete Technology Stack

### 1. Frontend Layer
- **Core Framework**: React 18.3+ with TypeScript (Strict Mode)
- **Build Tooling**: Vite 6+ with Hot Reloading and optimized production bundling
- **Design System & Styling**: Tailwind CSS 4.0 with custom dark/light high-contrast clinical theme tokens
- **Iconography**: Lucide React (`lucide-react`)
- **3D Graphics & WebGL**: Three.js (`three`, `@types/three`) for interactive real-time anatomical visualizations
- **Audio & Acoustic Engine**: Custom HTML5 Web Audio API synthesizer (`soundEngine.ts`) generating multi-frequency clinical beeps, ECG pulses, ultrasonic whooshes, and audio handovers
- **Animation System**: Motion (`motion/react`) with GPU-accelerated layout transitions
- **State & Context Management**: React Context architecture (`ThemeContext`, `LanguageContext`) with synchronous local storage persistence

### 2. Backend & API Services
- **Runtime Environment**: Node.js v20+ / ESM
- **Server Framework**: Express.js 4.21+
- **AI / LLM Integration**: Google GenAI TypeScript SDK (`@google/genai`) invoking **Gemini 2.5 Flash** with strict server-side API key isolation (`process.env.GEMINI_API_KEY`)
- **JSON Validation & Serialization**: Native JSON Schema validation with typed FHIR R4 resource definitions
- **Middleware & Security**: Express JSON body parsers, CORS security wrappers, and error boundary middlewares

### 3. Database & Cloud Storage
- **Primary Database**: Firebase Cloud Firestore with atomic transactions, security rules (`firestore.rules`), and client/server real-time listeners
- **Authentication**: Custom Indian Multi-Identity Auth (Mobile OTP, Aadhaar Number masking, ABHA 14-digit Health ID, and ABHA Address `@abdm`)
- **Schema Management**: Structured JSON blueprints (`firebase-blueprint.json`) mapping collections:
  - `patients`: Patient demographic and insurance identity
  - `clinical_sessions`: Active and historical triage diagnostic sessions
  - `ocr_documents`: Scanned prescription images, extracted medications, and drug interaction alerts
  - `consent_logs`: Section 6 DPDP Act tamper-evident consent audit records

### 4. Regulatory & Interoperability Standards
- **ABDM Standards**: Milestone 1 (ABHA Creation), Milestone 2 (HIP Record Push), Milestone 3 (HIU Record Pull)
- **Health Data Standards**: HL7 FHIR Release 4 (R4) with NRCES India StructureDefinitions
- **Clinical Vocabularies**: SNOMED-CT (Symptoms/Conditions), LOINC (Vitals & Observations), RxNorm/ATC (Drugs), ICD-10 (Diagnosis)
- **Data Protection Compliance**: Digital Personal Data Protection (DPDP) Act 2023, ISO/IEC 27001, ISO 27701

---

## 🇮🇳 18 Supported Indian Languages & Regional Dialects

Arogya AI Kiosk breaks the rural literacy barrier through dual-mode phonetic voice recognition and native UI translation across **18 official and regional languages**:

| Language Code | Language Name | Native Script | Primary Dialect Region | Audio TTS Voice Support |
| :--- | :--- | :--- | :--- | :--- |
| `hi` | Hindi | हिन्दी | Pan-India / North India | Native Hindi Neural |
| `bho` | Bhojpuri | भोजपुरी | Bihar, Eastern UP, Jharkhand | Native Bhojpuri Dialect |
| `mai` | Maithili | मैथिली | Mithila, North Bihar | Native Maithili Dialect |
| `mag` | Magahi | मगही | Central Bihar, Nalanda, Gaya | Native Magahi Dialect |
| `ang` | Angika | अंगिका | Bhagalpur, Munger, SE Bihar | Regional Accent |
| `baj` | Bajjika | बज्जिका | Muzaffarpur, Vaishali, Sitamarhi | Regional Accent |
| `ur` | Urdu | اُردُو | Pan-India / J&K / Telangana | Native Urdu Voice |
| `bn` | Bengali | বাংলা | West Bengal, Tripura, Assam | Native Bengali Voice |
| `ta` | Tamil | தமிழ் | Tamil Nadu, Puducherry | Native Tamil Voice |
| `te` | Telugu | తెలుగు | Andhra Pradesh, Telangana | Native Telugu Voice |
| `kn` | Kannada | ಕನ್ನಡ | Karnataka | Native Kannada Voice |
| `ml` | Malayalam | മലയാളം | Kerala, Lakshadweep | Native Malayalam Voice |
| `mr` | Marathi | मराठी | Maharashtra, Goa | Native Marathi Voice |
| `gu` | Gujarati | ગુજરાતી | Gujarat, Daman & Diu | Native Gujarati Voice |
| `pa` | Punjabi | ਪੰਜਾਬੀ | Punjab, Delhi, Haryana | Native Punjabi Voice |
| `or` | Odia | ଓଡ଼ିଆ | Odisha | Native Odia Voice |
| `as` | Assamese | অসমীয়া | Assam, North East | Native Assamese Voice |
| `en` | Indian English | English (IN) | Pan-India Medical Standard | English (India) Accent |

---

## 🏥 Deep-Dive: The 9 Core Clinical Features

```
+---------------------------------------------------------------------------------------------------+
|                                 9 CORE CLINICAL FEATURES OVERVIEW                                 |
+----+----------------------------------+-----------------------------+-----------------------------+
| #  | Feature Name                     | Primary Clinical Standard   | Core Functional Output      |
+----+----------------------------------+-----------------------------+-----------------------------+
| 01 | Multimodal Dual-Input Engine     | SNOMED-CT / Acoustic Corpus | 2D Locus + Voice Intake     |
| 02 | Adaptive Clinical Questioning    | SOCRATES Pain Framework     | Dynamic Branching Decision  |
| 03 | Emergency Red-Flag Detection     | ESI-1 / MTS / FAST / qSOFA  | 108 Ambulance Dispatch      |
| 04 | Dedicated AYUSH Mode             | Ashtavidha Pariksha & CCRAS | Tridosha & Pathya-Apathya   |
| 05 | Medicine OCR & Entity Extraction | RxNorm / WHO-ATC / BNF      | Drug Extraction & DDI Flag  |
| 06 | Chronological Medical Timeline   | FHIR Longitudinal Episode   | Multi-Year Health History   |
| 07 | Physician-Ready 15s SBAR Summary | SBAR & SOAP Clinical Chart  | QR Printout & Audio Brief   |
| 08 | ABDM & FHIR R4 Interoperability  | HL7 FHIR R4 / ABDM M1-M3    | Standardized JSON Bundles   |
| 09 | DPDP Privacy & Consent Engine    | DPDP Act 2023 Section 6     | SHA-256 Consent Artifacts   |
+----+----------------------------------+-----------------------------+-----------------------------+
```

### Feature 1: Multimodal Dual-Input Engine (`/datasets/01_multimodal_dual_input_dataset.json`)
- **Tactile 2D Body Map**: High-resolution anatomical vector body canvas where low-literacy patients touch the exact area of discomfort (e.g., retrosternal chest, right iliac fossa, frontal temporal region).
- **Continuous Speech Recognition**: Dual-input audio parser capturing rural voice complaints with automatic translation into clinical English terms and SNOMED-CT concept codes.
- **Symptom Hotspots & Pain Scaling**: Instant 1-to-10 visual pain dial with color-coded severity metrics.

### Feature 2: Adaptive Clinical Questioning (`/datasets/02_adaptive_clinical_questions_dataset.json`)
- **SOCRATES Protocol**: Algorithmic inquiry taking (Site, Onset, Character, Radiation, Associations, Timing, Exacerbating/Relieving, Severity).
- **Dynamic Decision Branching**: Automatically prunes non-essential questions; if a patient selects crushing chest pain, it immediately branches to left arm radiation and diaphoresis inquiries.

### Feature 3: Emergency Red-Flag Detection & 108 Dispatch (`/datasets/03_emergency_redflags_triage_dataset.json`)
- **Level-1 Emergency Syndromes**: Acute Coronary Syndrome (STEMI/NSTEMI), Acute Stroke (FAST), Septic Shock (qSOFA), Anaphylaxis, and Hemorrhagic Shock.
- **Automated Audio-Visual Beacon**: Code RED flashing alert with loud siren audio warnings on the kiosk terminal.
- **Instant GPS 108 Ambulance Dispatch**: Transmits live clinical telemetry, patient geo-coordinates, and required resuscitation equipment (e.g., defibrillator, oxygen) directly to emergency ambulance routing services.

### Feature 4: Dedicated AYUSH Mode & Ashtavidha Pariksha (`/datasets/04_ayush_integrative_diagnostics_dataset.json`)
- **8-Fold Ayurvedic Examination (*Ashtavidha Pariksha*)**: Standardized evaluation of *Nadi* (Pulse), *Jihwa* (Tongue/Ama), *Mutra* (Urine), *Mala* (Stool), *Shabda* (Voice), *Sparsha* (Touch), *Drik* (Eyes), and *Aakriti* (Habitus).
- **Tridoshic Scoring**: Real-time percentage distribution calculation for *Vata*, *Pitta*, and *Kapha*.
- **Prakriti & Pathya-Apathya Guidance**: Evidence-backed dietary and lifestyle prescriptions paired with classical Ayurvedic formulations (e.g., Kamadudha Ras, Trikatu Churna, Avipattikar Churna).

### Feature 5: Medicine OCR & Clinical Named Entity Recognition (`/datasets/05_medicine_ocr_ner_dataset.json`)
- **Prescription & Packaging Vision Extraction**: Scans handwritten or printed doctor prescriptions and strip packaging via camera.
- **Entity Extraction**: Recognizes brand names, active pharmaceutical ingredients (generic salts), ATC codes, strengths, and dosage frequencies (OD, BD, TDS, HS).
- **Drug-Drug Interaction (DDI) & Contraindications**: Identifies critical interactions (e.g., Telmisartan + NSAIDs/Aspirin, Metformin in severe renal impairment) with real-time severity badges.

### Feature 6: Chronological Medical Timeline (`/datasets/06_chronological_medical_timeline_dataset.json`)
- **Longitudinal EHR Trajectory**: Reconstructs patient medical history across outpatient visits, inpatient admissions, laboratory curves (HbA1c, Lipid profiles), and past surgical operations.
- **Interactive Vitals Trend Graphs**: Graphical tracking of Blood Pressure (Systolic/Diastolic), Pulse Rate, SpO2, and Blood Glucose trends over multi-year episodes.

### Feature 7: Physician-Ready 15-Second SBAR Summary (`/datasets/07_physician_sbar_summary_dataset.json`)
- **15-Second Executive Overview**: Structured in high-efficiency **SBAR** format (*Situation, Background, Assessment, Recommendation*) enabling busy doctors to digest complex patient cases in under 15 seconds.
- **SOAP Charting & Differential Probabilities**: Formatted Subjective, Objective, Assessment, and Plan notes with probabilistic differential diagnosis bars.
- **Audio Handover & Printable QR Slip**: Automated audio voiceover for doctors and one-click printable triage slip containing an encrypted verification QR code.

### Feature 8: ABDM & HL7 FHIR R4 Interoperability (`/datasets/08_abdm_hl7_fhir_r4_bundles_dataset.json`)
- **ABHA Identity Integration**: 14-digit ABHA ID and ABHA Address creation, instant KYC lookup, and mobile OTP linking.
- **HL7 FHIR R4 Bundles**: Generates compliant clinical documents incorporating `Composition`, `Patient`, `Practitioner`, `Condition`, `Observation`, and `Encounter` resources.
- **Milestone 1, 2, and 3 Compliant**: Ready for seamless national health record exchange across Health Information Providers (HIP) and Health Information Users (HIU).

### Feature 9: Digital Personal Data Protection (DPDP) Act Compliance (`/datasets/09_dpdp_privacy_consent_artifacts_dataset.json`)
- **Section 6 Granular Consent**: Multilingual privacy notice presented before any data collection with granular checkboxes for clinical triage, ABDM exchange, emergency ambulance sharing, and anonymized research.
- **SHA-256 Cryptographic Audit Proof**: Generates immutable consent artifact hashes stored in Firestore audit tables.
- **Right to Withdraw Consent**: 1-click consent revocation with instant local and cloud data masking.

---

## 📊 Complete 9 Feature Datasets Catalog

All 9 clinical datasets are stored in standardized, production-ready JSON formats in the `/datasets/` directory and re-exported via `/src/data/featureDatasets.ts`:

| # | Dataset File Path | Description & Standards | Key Data Structures |
| :--- | :--- | :--- | :--- |
| **01** | `/datasets/01_multimodal_dual_input_dataset.json` | 2D Coordinate Map & Multi-Dialect Acoustic Speech Corpus | `anatomicalLoci`, `speechAcousticCorpus`, `extractedEntities` |
| **02** | `/datasets/02_adaptive_clinical_questions_dataset.json` | SOCRATES Algorithmic Branching Decision Question Trees | `branchingQuestionTrees`, `subsequentNodes`, `options` |
| **03** | `/datasets/03_emergency_redflags_triage_dataset.json` | Emergency Severity Index (ESI 1-5) & 108 Dispatch Payload | `emergencySyndromes`, `vitalSignsThresholds`, `gpsTelemetryPayload` |
| **04** | `/datasets/04_ayush_integrative_diagnostics_dataset.json` | Ashtavidha Pariksha, Tridosha & Pathya-Apathya Formulations | `ashtavidhaParikshaMetrics`, `prakritiProfiles`, `classicalFormulations` |
| **05** | `/datasets/05_medicine_ocr_ner_dataset.json` | Prescription OCR, RxNorm/ATC NER & DDI Matrix | `samplePrescriptions`, `extractedEntities`, `drugDrugInteractions` |
| **06** | `/datasets/06_chronological_medical_timeline_dataset.json` | Longitudinal EHR History, Surgery Records & Vitals Curves | `patientTimelines`, `events`, `vitalsSnapshot` |
| **07** | `/datasets/07_physician_sbar_summary_dataset.json` | 15-Second SBAR Handover, SOAP Notes & QR Printout Slip | `sbarSummaries`, `situation`, `assessment`, `soapNote` |
| **08** | `/datasets/08_abdm_hl7_fhir_r4_bundles_dataset.json` | Production HL7 FHIR Release 4 JSON Clinical Document Bundle | `Bundle`, `Composition`, `Patient`, `Condition`, `Observation` |
| **09** | `/datasets/09_dpdp_privacy_consent_artifacts_dataset.json` | DPDP Act 2023 Sec 6 Consent Artifacts & SHA-256 Audit Logs | `consentArtifacts`, `processingPurposes`, `cryptographicProof` |

---

## 🔌 API Reference Specification

### 1. Authentication & Patient Identity
- `POST /api/auth/send-otp`
  - **Body**: `{ "mobile": "9876543210", "type": "mobile" | "aadhaar" | "abha" }`
  - **Response**: `{ "success": true, "sessionToken": "...", "expiresIn": 300 }`
- `POST /api/auth/verify-otp`
  - **Body**: `{ "sessionToken": "...", "otp": "459021" }`
  - **Response**: `{ "success": true, "patient": { "id": "PAT-90821", "name": "Rajesh Kumar Verma", "abhaAddress": "rajesh.verma@abdm" } }`
- `POST /api/auth/abha-lookup`
  - **Body**: `{ "abhaId": "91-4589-2041-8890" }`
  - **Response**: `{ "found": true, "patient": { ... } }`

### 2. Clinical Triage & AI Diagnostics
- `POST /api/ai/diagnose`
  - **Body**: `{ "patientId": "PAT-90821", "symptoms": [...], "locus": "Chest", "vitals": { "bp": "162/98", "pulse": 94, "spo2": 96 }, "language": "hi" }`
  - **Response**: `{ "sbar": { ... }, "differentialDiagnoses": [...], "redFlagAlert": true, "ayushTridosha": { "vata": 35, "pitta": 50, "kapha": 15 } }`
- `POST /api/ai/ocr-prescription`
  - **Body**: `{ "imageBase64": "data:image/jpeg;base64,...", "patientId": "PAT-90821" }`
  - **Response**: `{ "extractedMedications": [...], "ddiAlerts": [...], "confidenceScore": 0.98 }`

### 3. Emergency Dispatch & ABDM Gateway
- `POST /api/emergency/dispatch-108`
  - **Body**: `{ "patientId": "PAT-90821", "condition": "CRITICAL_ACS", "kioskLocation": { "lat": 25.5941, "lng": 85.1376 } }`
  - **Response**: `{ "dispatchId": "AMB-108-PATNA-9921", "estimatedArrivalMinutes": 8, "ambulanceNumber": "BR-01-GA-8821" }`
- `GET /api/abdm/fhir-bundle/:patientId`
  - **Response**: Full HL7 FHIR R4 JSON clinical document bundle.

---

## 💻 Installation & Local Development Guide

### Prerequisites
- **Node.js**: v20.0.0 or higher
- **Package Manager**: `npm` (v10+) or `bun` / `pnpm`
- **Modern Web Browser**: Chrome 110+, Edge, Firefox, or Safari with WebGL and Web Audio support

### Step-by-Step Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/arogya-ai-kiosk.git
   cd arogya-ai-kiosk
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Copy the example environment template:
   ```bash
   cp .env.example .env
   ```
   Add your Google Gemini API Key:
   ```env
   # .env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   The development server will boot on `http://localhost:3000` (port 3000 is externally exposed).

5. **Linting and Type Checking**
   ```bash
   npm run lint
   ```

6. **Production Build & Verification**
   ```bash
   npm run build
   npm start
   ```

---

## 🔒 Security, Privacy & Medical Ethics Safeguards

1. **Zero Secret Leakage**: All LLM and API keys are strictly retained on the Node.js backend (`server.ts`). No client-side exposure of `GEMINI_API_KEY`.
2. **DPDP Act 2023 Compliance**: Mandatory Section 6 digital consent artifacts with explicit purpose tags, notice logs in 18 languages, and 1-click revocation.
3. **Medical Disclaimer**: Arogya AI Kiosk is a clinical decision-support triage aid. All automated impressions, prescriptions, and SBAR summaries are flagged for validation by a registered medical practitioner (RMP) or emergency medical officer (EMO).
4. **Data Encryption**: All patient records and clinical sessions in Firestore are secured with AES-256 at rest and TLS 1.3 in transit.

---

## 📜 License & Compliance Acknowledgements

Developed for public health infrastructure enhancement under the guidelines of:
- **National Health Authority (NHA)** - Ayushman Bharat Digital Mission (ABDM)
- **Ministry of Electronics and Information Technology (MeitY)** - Digital Personal Data Protection Act 2023
- **Ministry of AYUSH**, Government of India
- **HL7 India & NRCES** - National Resource Centre for EHR Standards

*Empowering healthcare access across every village, town, and district of Bharat.* 🇮🇳
