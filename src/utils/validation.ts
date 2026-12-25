/**
 * Strict Real Identifier Validation Utilities
 * Validates Indian Mobile Numbers, UIDAI Aadhaar Numbers, and ABDM ABHA IDs
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  formatted?: string;
}

/**
 * Validates 10-digit Indian Mobile Numbers
 * - Exactly 10 digits
 * - Must start with 6, 7, 8, or 9
 * - Rejects all-identical digits (0000000000, 1111111111, 9999999999, etc.)
 * - Rejects invalid dummy sequences (1234567890, 0123456789, 1234512345, etc.)
 */
export function validateIndianMobileNumber(phone: string): ValidationResult {
  const clean = phone.replace(/\D/g, '');

  if (!clean) {
    return { isValid: false, error: 'कृपया मोबाइल नंबर दर्ज करें (Please enter mobile number)' };
  }

  if (clean.length !== 10) {
    return {
      isValid: false,
      error: `मोबाइल नंबर 10 अंकों का होना चाहिए (वर्तमान: ${clean.length} अंक)`,
    };
  }

  // Must start with 6, 7, 8, or 9
  if (!/^[6-9]/.test(clean)) {
    return {
      isValid: false,
      error: 'अमान्य मोबाइल नंबर! भारतीय मोबाइल नंबर 6, 7, 8, या 9 से शुरू होना चाहिए',
    };
  }

  // Check repeating single digit (e.g., 0000000000, 9999999999, 8888888888, 7777777777, 1111111111)
  if (/^(\d)\1{9}$/.test(clean)) {
    return {
      isValid: false,
      error: 'अमान्य मोबाइल नंबर! एक ही अंक को 10 बार दोहराया नहीं जा सकता',
    };
  }

  // Check common fake dummy sequences
  const fakeSequences = [
    '1234567890',
    '0123456789',
    '0000000000',
    '1234512345',
    '9876598765',
    '1122334455',
    '9988776655',
    '6789012345',
  ];

  if (fakeSequences.includes(clean)) {
    return {
      isValid: false,
      error: 'अमान्य डमी नंबर! कृपया अपना वास्तविक एवं सक्रिय 10-अंकों का मोबाइल नंबर दर्ज करें',
    };
  }

  return {
    isValid: true,
    formatted: clean,
  };
}

/**
 * Validates 12-digit Indian Aadhaar Numbers
 * - Exactly 12 digits
 * - UIDAI Rule: Cannot start with 0 or 1 (must start with 2-9)
 * - Rejects all-identical digits
 * - Rejects obvious dummy sequences
 */
export function validateIndianAadhaarNumber(aadhaar: string): ValidationResult {
  const clean = aadhaar.replace(/\D/g, '');

  if (!clean) {
    return { isValid: false, error: 'कृपया 12-अंकों का आधार नंबर दर्ज करें (Enter Aadhaar number)' };
  }

  if (clean.length !== 12) {
    return {
      isValid: false,
      error: `आधार नंबर ठीक 12 अंकों का होना चाहिए (वर्तमान: ${clean.length} अंक)`,
    };
  }

  // UIDAI: First digit cannot be 0 or 1
  if (/^[0-1]/.test(clean)) {
    return {
      isValid: false,
      error: 'UIDAI नियम: आधार नंबर 0 या 1 से शुरू नहीं हो सकता (2 से 9 से शुरू होना चाहिए)',
    };
  }

  // Check repeating single digit (e.g. 000000000000, 222222222222, 999999999999)
  if (/^(\d)\1{11}$/.test(clean)) {
    return {
      isValid: false,
      error: 'अमान्य आधार नंबर! एक ही अंक 12 बार नहीं हो सकता',
    };
  }

  // Dummy sequences
  const fakeAadhaar = [
    '123456789012',
    '123412341234',
    '234567890123',
    '987654321098',
    '223344556677',
  ];

  if (fakeAadhaar.includes(clean)) {
    return {
      isValid: false,
      error: 'अमान्य डमी आधार नंबर! कृपया वास्तविक 12-अंकों का आधार नंबर दर्ज करें',
    };
  }

  const formatted = clean.replace(/(\d{4})(\d{4})?(\d{4})?/, (_, p1, p2, p3) => {
    let res = p1;
    if (p2) res += ' ' + p2;
    if (p3) res += ' ' + p3;
    return res;
  });

  return {
    isValid: true,
    formatted,
  };
}

/**
 * Validates ABDM ABHA ID or PHR Address
 * - 14-digit ABHA ID (starts with 91-XXXX-XXXX-XXXX)
 * - Or PHR Address (username@abdm or username@sbx)
 */
export function validateAbhaIdentifier(abha: string): ValidationResult {
  const trimmed = abha.trim();

  if (!trimmed) {
    return { isValid: false, error: 'कृपया आभा आईडी या PHR पता दर्ज करें' };
  }

  // PHR Handle Format (e.g., patient.name@abdm)
  if (trimmed.includes('@')) {
    const phrRegex = /^[a-zA-Z0-9._-]{3,}@(abdm|sbx|ndhm|healthid|abdm\.gov\.in)$/i;
    if (!phrRegex.test(trimmed)) {
      return {
        isValid: false,
        error: 'अमान्य PHR पता! मान्य प्रारूप: name@abdm या patient123@abdm',
      };
    }
    return {
      isValid: true,
      formatted: trimmed.toLowerCase(),
    };
  }

  // 14-Digit ABHA Number Format
  const clean = trimmed.replace(/\D/g, '');

  if (clean.length !== 14) {
    return {
      isValid: false,
      error: `14-अंकों की आभा आईडी आवश्यक है (वर्तमान: ${clean.length} अंक)`,
    };
  }

  if (!clean.startsWith('91')) {
    return {
      isValid: false,
      error: 'राष्ट्रीय स्वास्थ्य मिशन (NHA) आभा आईडी 91 से शुरू होनी चाहिए (91-XXXX-XXXX-XXXX)',
    };
  }

  if (/^(\d)\1{13}$/.test(clean)) {
    return {
      isValid: false,
      error: 'अमान्य आभा आईडी! एक ही अंक को दोहराया नहीं जा सकता',
    };
  }

  const formatted = clean.replace(/(\d{2})(\d{4})?(\d{4})?(\d{4})?/, (_, p1, p2, p3, p4) => {
    let res = p1;
    if (p2) res += '-' + p2;
    if (p3) res += '-' + p3;
    if (p4) res += '-' + p4;
    return res;
  });

  return {
    isValid: true,
    formatted,
  };
}

/**
 * Validates Patient Name
 */
export function validatePatientName(name: string): ValidationResult {
  const clean = name.trim();
  if (!clean) {
    return { isValid: false, error: 'कृपया मरीज़ का पूरा नाम दर्ज करें' };
  }
  if (clean.length < 2) {
    return { isValid: false, error: 'नाम कम से कम 2 अक्षरों का होना चाहिए' };
  }
  if (!/^[a-zA-Z\u0900-\u097F\s.'-]+$/.test(clean)) {
    return { isValid: false, error: 'नाम में केवल अक्षर, स्पेस या बिंदी मान्य हैं' };
  }
  return { isValid: true, formatted: clean };
}

/**
 * Validates Age
 */
export function validatePatientAge(age: string | number): ValidationResult {
  const num = typeof age === 'string' ? parseInt(age, 10) : age;
  if (isNaN(num) || num <= 0 || num > 125) {
    return { isValid: false, error: 'कृपया 1 से 125 वर्ष के बीच की मान्य आयु दर्ज करें' };
  }
  return { isValid: true, formatted: num.toString() };
}

/**
 * Validates Indian Pincode
 */
export function validatePincode(pincode: string): ValidationResult {
  const clean = pincode.replace(/\D/g, '');
  if (clean.length !== 6 || !/^[1-8][0-9]{5}$/.test(clean)) {
    return { isValid: false, error: 'कृपया 6-अंकों का मान्य भारतीय पिनकोड दर्ज करें (1-8 से शुरू होने वाला)' };
  }
  return { isValid: true, formatted: clean };
}
