/**
 * Validates an Indian Limited Liability Partnership Identification Number (LLPIN).
 * Standard MCA format: AAA-1234 (3 alphabetic characters, hyphen, 4 numeric digits).
 * Accepts documented separator variations (e.g., AAA1234, AAA 1234, AAA - 1234)
 * and normalizes to AAA-1234.
 */

export function normalizeLLPIN(rawInput) {
  const cleaned = String(rawInput ?? '').trim().toUpperCase();
  // Normalize spaces around hyphen or single space separator between 3 chars and 4 chars
  const compact = cleaned.replace(/\s*-\s*/g, '-').replace(/\s+/g, '-');

  if (/^[A-Z0-9]{7}$/.test(compact)) {
    return `${compact.slice(0, 3)}-${compact.slice(3, 7)}`;
  }

  return compact;
}

export function validateLlpinPrefix(prefix) {
  if (!/^[A-Z]{3}$/.test(prefix)) {
    return `LLPIN prefix "${prefix}" must contain three alphabetic characters (A-Z).`;
  }
  return null;
}

export function validateLlpinSuffix(suffix) {
  if (!/^\d{4}$/.test(suffix)) {
    return `LLPIN suffix "${suffix}" must contain four numeric digits (0-9).`;
  }
  return null;
}

export function validateLLPIN(rawInput) {
  const original = String(rawInput ?? '').trim();
  const normalized = normalizeLLPIN(original);
  const errors = [];
  let segments = null;

  if (normalized.includes('-')) {
    const parts = normalized.split('-');
    if (parts.length !== 2) {
      errors.push(
        'Invalid LLPIN format: Expected a single hyphen separating 3 letters and 4 digits (e.g., AAA-1234).'
      );
    } else {
      const [prefix, suffix] = parts;
      let prefixValid = prefix.length === 3;
      let suffixValid = suffix.length === 4;

      if (!prefixValid || !suffixValid) {
        errors.push(
          `Invalid LLPIN segment lengths: Expected 3 letters and 4 digits (received ${prefix.length} and ${suffix.length}).`
        );
      }
      if (prefix.length === 3) {
        const prefixErr = validateLlpinPrefix(prefix);
        if (prefixErr) {
          errors.push(prefixErr);
          prefixValid = false;
        }
      }
      if (suffix.length === 4) {
        const suffixErr = validateLlpinSuffix(suffix);
        if (suffixErr) {
          errors.push(suffixErr);
          suffixValid = false;
        }
      }

      segments = [
        { label: 'Prefix', value: prefix || '—', isValid: prefixValid },
        { label: 'Separator', value: '-', isValid: true },
        { label: 'Suffix', value: suffix || '—', isValid: suffixValid },
      ];
    }
  } else if (/^[A-Z0-9]+$/.test(normalized)) {
    errors.push(
      `Invalid LLPIN length: Expected 7 alphanumeric characters in AAA-1234 format (received ${normalized.length}).`
    );
  } else {
    errors.push(
      'Invalid LLPIN separator or characters: Expected format AAA-1234 (3 letters, hyphen, 4 digits).'
    );
  }

  const isValid = errors.length === 0;

  return {
    original,
    normalized,
    entityType: 'LLP',
    isValid,
    validityCategory: isValid ? 'structurally_valid' : 'invalid_format',
    listedStatus: 'Not encoded',
    state: 'Not encoded',
    incorporationYear: 'Not encoded',
    companyType: 'Not applicable',
    segments,
    errors,
  };
}
