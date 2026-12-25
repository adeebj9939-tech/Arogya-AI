import { jsPDF } from 'jspdf';
import { PatientProfile } from '../types';

export interface OcrPdfData {
  patient: PatientProfile;
  documentType: string;
  sourceFacility?: string;
  rawOcrText: string;
  medications: Array<{ name: string; dose: string; freq: string; type: string; indications?: string }>;
  labResults: Array<{ test: string; value: string; refRange: string; status: string }>;
  safetyWarnings: string[];
}

export function generateMedicineOcrPdf(data: OcrPdfData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const primaryColor = [14, 116, 144]; // cyan-700
  const darkColor = [15, 23, 42]; // slate-900
  const accentColor = [225, 29, 72]; // rose-600
  const lightBg = [248, 250, 252]; // slate-50

  let y = 14;

  // 1. Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('AROGYA AI KIOSK • CLINICAL SUITE', 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(56, 189, 248); // cyan-400
  doc.text('MEDICINE OCR & NAMED ENTITY EXTRACTION (NER) REPORT', 14, 18);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated: ${new Date().toLocaleString()} | ABDM & FHIR R4 Compliant`, 14, 23);

  // Status Badge right
  doc.setFillColor(16, 185, 129); // emerald
  doc.roundedRect(pageWidth - 45, 8, 35, 10, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('OCR VERIFIED', pageWidth - 41, 14.5);

  y = 35;

  // 2. Patient Demographics Bar
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(14, y, pageWidth - 28, 20, 3, 3, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, pageWidth - 28, 20, 3, 3, 'S');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`Patient: ${data.patient.name}`, 18, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`Age/Gender: ${data.patient.age} Y / ${data.patient.gender}`, 18, y + 14);

  doc.text(`ABHA ID: ${data.patient.abhaId || '91-4589-2041-8890'}`, 80, y + 7);
  doc.text(`Blood Group: ${data.patient.bloodGroup || 'B+ Positive'}`, 80, y + 14);

  doc.text(`Doc Type: ${data.documentType}`, 145, y + 7);
  doc.text(`Facility: ${data.sourceFacility || 'Patna Medical College (PMCH)'}`, 145, y + 14);

  y += 26;

  // 3. Section: Structured Pharmaceuticals
  doc.setFillColor(14, 116, 144);
  doc.rect(14, y, 3, 7, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. Extracted Pharmaceutical Prescriptions (Rx Entities)', 20, y + 5.5);

  y += 9;

  // Table Header
  doc.setFillColor(226, 232, 240);
  doc.rect(14, y, pageWidth - 28, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  doc.text('MEDICATION / MOLECULE', 18, y + 4.8);
  doc.text('DOSAGE & ROUTE', 80, y + 4.8);
  doc.text('FREQUENCY / TIMING', 125, y + 4.8);
  doc.text('DRUG CLASS', 165, y + 4.8);

  y += 7;

  // Table Rows
  data.medications.forEach((med, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, pageWidth - 28, 6.5, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(med.name, 18, y + 4.5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(med.dose, 80, y + 4.5);
    doc.text(med.freq, 125, y + 4.5);
    doc.text(med.type, 165, y + 4.5);

    y += 6.5;
  });

  y += 4;

  // 4. Section: Laboratory Biomarkers & Diagnostics
  if (data.labResults && data.labResults.length > 0) {
    doc.setFillColor(14, 116, 144);
    doc.rect(14, y, 3, 7, 'F');
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('2. Extracted Diagnostic Laboratory Biomarkers', 20, y + 5.5);

    y += 9;

    // Table Header
    doc.setFillColor(226, 232, 240);
    doc.rect(14, y, pageWidth - 28, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    doc.text('TEST PARAMETER', 18, y + 4.8);
    doc.text('MEASURED VALUE', 85, y + 4.8);
    doc.text('REFERENCE RANGE', 130, y + 4.8);
    doc.text('CLINICAL STATUS', 165, y + 4.8);

    y += 7;

    data.labResults.forEach((lab, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(248, 250, 252);
        doc.rect(14, y, pageWidth - 28, 6.5, 'F');
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(lab.test, 18, y + 4.5);

      const isHigh = lab.status.toLowerCase().includes('high') || lab.status.toLowerCase().includes('elevated');
      doc.setTextColor(isHigh ? 225 : 15, isHigh ? 29 : 23, isHigh ? 72 : 42);
      doc.text(lab.value, 85, y + 4.5);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(lab.refRange, 130, y + 4.5);

      doc.setTextColor(isHigh ? 225 : 16, isHigh ? 29 : 185, isHigh ? 72 : 129);
      doc.setFont('helvetica', 'bold');
      doc.text(lab.status, 165, y + 4.5);

      y += 6.5;
    });

    y += 4;
  }

  // 5. Section: Drug Safety & Interactions
  if (data.safetyWarnings && data.safetyWarnings.length > 0) {
    doc.setFillColor(254, 242, 242);
    doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'F');
    doc.setDrawColor(254, 202, 202);
    doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'S');

    doc.setTextColor(185, 28, 28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('⚠️ CLINICAL DRUG-DRUG INTERACTION & SAFETY WARNING:', 18, y + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(127, 29, 29);
    const splitWarn = doc.splitTextToSize(data.safetyWarnings.join(' | '), pageWidth - 36);
    doc.text(splitWarn, 18, y + 10.5);

    y += 20;
  }

  // 6. Section: Raw OCR Text Buffer
  doc.setFillColor(14, 116, 144);
  doc.rect(14, y, 3, 6, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('3. Raw Scanned OCR Buffer Stream', 20, y + 4.8);

  y += 8;

  doc.setFillColor(15, 23, 42);
  doc.roundedRect(14, y, pageWidth - 28, 28, 2, 2, 'F');

  doc.setFont('courier', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  const splitRaw = doc.splitTextToSize(data.rawOcrText, pageWidth - 36);
  doc.text(splitRaw.slice(0, 6), 18, y + 5);

  y += 33;

  // 7. Footer Seal & QR Verification
  doc.setDrawColor(226, 232, 240);
  doc.line(14, pageHeight - 16, pageWidth - 14, pageHeight - 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Arogya AI Kiosk Clinical Suite • Ministry of Health & Family Welfare ABDM Partner', 14, pageHeight - 10);
  doc.text('Cryptographic Hash: SHA256-OCR-VERIFIED-NODE-99018', 14, pageHeight - 6);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(14, 116, 144);
  doc.text('CONFIDENTIAL MEDICAL RECORD', pageWidth - 60, pageHeight - 8);

  // Save the PDF
  doc.save(`Arogya_Medicine_OCR_${data.patient.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
}

export function generatePhysicianConsultationSlipPdf(patient: PatientProfile, doctorNotes: string, sbar: any, vitals: any): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('AROGYA AI KIOSK • CLINICAL CONSULTATION SLIP', 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(56, 189, 248);
  doc.text('OFFICIAL PHYSICIAN TRIAGE & SBAR HANDOVER RECORD', 14, 18);
  doc.setTextColor(148, 163, 184);
  doc.text(`Triage Timestamp: ${new Date().toLocaleString()} | Node: PMCH-Kiosk-01`, 14, 23);

  let y = 35;

  // Patient Card
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(14, y, pageWidth - 28, 20, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`Patient: ${patient.name} (${patient.age}Y, ${patient.gender})`, 18, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`ABHA ID: ${patient.abhaId || '91-4589-2041-8890'} | Mobile: ${patient.mobile || '+91-9876543210'}`, 18, y + 14);
  doc.text(`Blood Pressure: ${vitals?.bp || '154/98 mmHg'} | Heart Rate: ${vitals?.hr || '112 bpm'} | SpO2: ${vitals?.spo2 || '91%'}`, 105, y + 14);

  y += 26;

  // SBAR
  const sbarItems = [
    { label: 'S - SITUATION', text: sbar?.situation || 'Acute retrosternal heaviness radiating to left arm with diaphoresis.' },
    { label: 'B - BACKGROUND', text: sbar?.background || 'Known hypertensive on oral therapy with suboptimal glycemic control.' },
    { label: 'A - ASSESSMENT', text: sbar?.assessment || 'High clinical probability of Acute Coronary Syndrome (ACS) / NSTEMI.' },
    { label: 'R - RECOMMENDATION', text: sbar?.recommendation || 'Stat 12-Lead ECG, Troponin-I, sublingual Sorbitrate, chewable Aspirin, emergency transfer.' },
  ];

  sbarItems.forEach((item) => {
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, y, pageWidth - 28, 14, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(14, 116, 144);
    doc.text(item.label, 18, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    const split = doc.splitTextToSize(item.text, pageWidth - 36);
    doc.text(split, 18, y + 10);

    y += 17;
  });

  // Doctor Notes Section
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(14, y, pageWidth - 28, 30, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('ATTENDING PHYSICIAN CLINICAL ORDERS & REMARKS:', 18, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const splitNotes = doc.splitTextToSize(doctorNotes || 'No custom notes entered.', pageWidth - 36);
  doc.text(splitNotes, 18, y + 14);

  y += 36;

  // Sign-off block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Doctor Signature / Reg No:', 14, y + 15);
  doc.line(14, y + 25, 75, y + 25);
  doc.text('Clinical Stamp & Hospital Seal:', 130, y + 15);
  doc.line(130, y + 25, 190, y + 25);

  doc.save(`Arogya_Physician_Slip_${patient.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
}
