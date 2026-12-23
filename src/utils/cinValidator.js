import {
  COMPANY_TYPE_CODES,
  LISTING_STATUS_CODES,
  MIN_INCORPORATION_YEAR,
  STATE_CODES,
} from './constants.js';

export function validateCinLength(cin) {
  if (cin.length !== 21) {
    return `Invalid length: Expected 21 characters (received ${cin.length}).`;
  }
  return null;
}

export function validateListingStatus(char) {
  if (!LISTING_STATUS_CODES[char]) {
    return `Invalid listing character "${char}": Expected "L" (Listed) or "U" (Unlisted).`;
  }
  return null;
}

export function validateIndustryCode(code) {
  if (!/^\d{5}$/.test(code)) {
    return `Industry code "${code}" must contain five digits (0-9).`;
  }
  return null;
}

export function validateStateCode(code) {
  if (!/^[A-Z]{2}$/.test(code)) {
    return {
      formatError: `State code "${code}" must contain two alphabetic characters (A-Z).`,
      codeError: null,
    };
  }
  if (!STATE_CODES[code]) {
    return {
      formatError: null,
      codeError: `Unknown state code "${code}".`,
    };
  }
  return { formatError: null, codeError: null };
}

export function validateIncorporationYear(yearStr, currentYear = new Date().getFullYear()) {
  if (!/^\d{4}$/.test(yearStr)) {
    return `Invalid incorporation year "${yearStr}": Must contain four digits.`;
  }
  const yearNum = Number(yearStr);
  if (yearNum < MIN_INCORPORATION_YEAR || yearNum > currentYear) {
    return `Invalid incorporation year "${yearStr}": Must be between ${MIN_INCORPORATION_YEAR} and ${currentYear}.`;
  }
  return null;
}

export function validateCompanyTypeCode(code) {
  if (!/^[A-Z]{3}$/.test(code)) {
    return {
      formatError: `Company type code "${code}" must contain three alphabetic characters (A-Z).`,
      codeError: null,
    };
  }
  if (!COMPANY_TYPE_CODES[code]) {
    return {
      formatError: null,
      codeError: `Unsupported company type code "${code}".`,
    };
  }
  return { formatError: null, codeError: null };
}

export function validateRegistrationNumber(regStr) {
  if (!/^\d{6}$/.test(regStr)) {
    return `Registration number "${regStr}" must contain six digits (0-9).`;
  }
  return null;
}

/**
 * Validates a 21-character Indian Corporate Identification Number (CIN).
 * Collects all segment errors and distinguishes between:
 * - structurally_valid
 * - valid_format_unrecognized_code
 * - invalid_format
 */
export function validateCIN(rawInput, currentYear = new Date().getFullYear()) {
  const original = String(rawInput ?? '');
  const normalized = original.trim().toUpperCase();

  const lengthError = validateCinLength(normalized);
  if (lengthError) {
    return {
      original: original.trim(),
      normalized,
      entityType: 'Company',
      isValid: false,
      validityCategory: 'invalid_format',
      listedStatus: 'Not applicable',
      state: 'Not applicable',
      incorporationYear: 'Not applicable',
      companyType: 'Not applicable',
      errors: [lengthError],
    };
  }

  const listingChar = normalized.slice(0, 1);
  const industryCode = normalized.slice(1, 6);
  const stateCode = normalized.slice(6, 8);
  const yearStr = normalized.slice(8, 12);
  const companyTypeCode = normalized.slice(12, 15);
  const regNumber = normalized.slice(15, 21);

  const formatErrors = [];
  const codeErrors = [];

  const listingErr = validateListingStatus(listingChar);
  if (listingErr) formatErrors.push(listingErr);

  const industryErr = validateIndustryCode(industryCode);
  if (industryErr) formatErrors.push(industryErr);

  const stateCheck = validateStateCode(stateCode);
  if (stateCheck.formatError) formatErrors.push(stateCheck.formatError);
  if (stateCheck.codeError) codeErrors.push(stateCheck.codeError);

  const yearErr = validateIncorporationYear(yearStr, currentYear);
  if (yearErr) formatErrors.push(yearErr);

  const typeCheck = validateCompanyTypeCode(companyTypeCode);
  if (typeCheck.formatError) formatErrors.push(typeCheck.formatError);
  if (typeCheck.codeError) codeErrors.push(typeCheck.codeError);

  const regErr = validateRegistrationNumber(regNumber);
  if (regErr) formatErrors.push(regErr);

  const allErrors = [...formatErrors, ...codeErrors];

  let validityCategory = 'structurally_valid';
  if (formatErrors.length > 0) {
    validityCategory = 'invalid_format';
  } else if (codeErrors.length > 0) {
    validityCategory = 'valid_format_unrecognized_code';
  }

  const segments = [
    { label: 'Listing', value: listingChar, isValid: !listingErr },
    { label: 'Industry', value: industryCode, isValid: !industryErr },
    {
      label: 'State',
      value: stateCode,
      isValid: !stateCheck.formatError && !stateCheck.codeError,
    },
    { label: 'Year', value: yearStr, isValid: !yearErr },
    {
      label: 'Type',
      value: companyTypeCode,
      isValid: !typeCheck.formatError && !typeCheck.codeError,
    },
    { label: 'Reg. No.', value: regNumber, isValid: !regErr },
  ];

  return {
    original: original.trim(),
    normalized,
    entityType: 'Company',
    isValid: allErrors.length === 0,
    validityCategory,
    listedStatus: LISTING_STATUS_CODES[listingChar] || 'Not applicable',
    state: STATE_CODES[stateCode] ? `${STATE_CODES[stateCode]} (${stateCode})` : 'Not applicable',
    incorporationYear: !yearErr ? yearStr : 'Not applicable',
    companyType: COMPANY_TYPE_CODES[companyTypeCode]
      ? `${COMPANY_TYPE_CODES[companyTypeCode]} (${companyTypeCode})`
      : 'Not applicable',
    segments,
    errors: allErrors,
  };
}
