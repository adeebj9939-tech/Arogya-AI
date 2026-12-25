/**
 * Arogya AI Kiosk - 9 Core Clinical Feature Datasets
 * Typed exports of all 9 clinical datasets for consumption across UI and API workflows.
 */

import multimodalDataset from '../../datasets/01_multimodal_dual_input_dataset.json';
import adaptiveQuestionsDataset from '../../datasets/02_adaptive_clinical_questions_dataset.json';
import emergencyRedFlagsDataset from '../../datasets/03_emergency_redflags_triage_dataset.json';
import ayushDataset from '../../datasets/04_ayush_integrative_diagnostics_dataset.json';
import medicineOcrDataset from '../../datasets/05_medicine_ocr_ner_dataset.json';
import timelineDataset from '../../datasets/06_chronological_medical_timeline_dataset.json';
import physicianSummaryDataset from '../../datasets/07_physician_sbar_summary_dataset.json';
import abdmFhirDataset from '../../datasets/08_abdm_hl7_fhir_r4_bundles_dataset.json';
import dpdpConsentDataset from '../../datasets/09_dpdp_privacy_consent_artifacts_dataset.json';
import datasetCatalog from '../../datasets/dataset_catalog.json';

export {
  multimodalDataset,
  adaptiveQuestionsDataset,
  emergencyRedFlagsDataset,
  ayushDataset,
  medicineOcrDataset,
  timelineDataset,
  physicianSummaryDataset,
  abdmFhirDataset,
  dpdpConsentDataset,
  datasetCatalog,
};

export const CLINICAL_FEATURE_DATASETS = [
  { id: 'multimodal', title: 'Multimodal Dual-Input Dataset', data: multimodalDataset },
  { id: 'adaptive_questions', title: 'Adaptive Clinical Questions Dataset', data: adaptiveQuestionsDataset },
  { id: 'emergency_redflags', title: 'Emergency Red-Flags Triage Dataset', data: emergencyRedFlagsDataset },
  { id: 'ayush_mode', title: 'AYUSH Integrative Diagnostics Dataset', data: ayushDataset },
  { id: 'medical_ocr', title: 'Medicine OCR & NER Dataset', data: medicineOcrDataset },
  { id: 'chronological_timeline', title: 'Chronological Medical Timeline Dataset', data: timelineDataset },
  { id: 'physician_summary', title: 'Physician SBAR Summary Dataset', data: physicianSummaryDataset },
  { id: 'abdm_fhir', title: 'ABDM & HL7 FHIR R4 Bundle Dataset', data: abdmFhirDataset },
  { id: 'dpdp_compliance', title: 'DPDP Privacy & Consent Artifacts Dataset', data: dpdpConsentDataset },
];
