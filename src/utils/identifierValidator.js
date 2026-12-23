import { validateCIN } from './cinValidator.js';
import { validateLLPIN } from './llpinValidator.js';
import { MAX_RECOMMENDED_IDENTIFIERS } from './constants.js';

/**
 * Determines whether a raw input line is intended as an LLPIN or a CIN
 * and delegates to the corresponding validator.
 */
export function validateIdentifier(rawInput, currentYear = new Date().getFullYear()) {
  const trimmed = String(rawInput ?? '').trim();
  const compact = trimmed.replace(/\s+/g, '');

  // Route to LLPIN when length is <= 9, or when a hyphen is present in a short identifier
  if ((compact.includes('-') && compact.length <= 11) || compact.length <= 9) {
    return validateLLPIN(trimmed);
  }

  return validateCIN(trimmed, currentYear);
}

/**
 * Parses multi-line input, ignores blank lines, validates each identifier,
 * tracks duplicates based on normalized values, and flags large batches.
 */
export function validateBatch(rawText, currentYear = new Date().getFullYear()) {
  const lines = String(rawText ?? '').split(/\r?\n/);
  const nonEmptyLines = lines.map((line) => line.trim()).filter((line) => line.length > 0);

  const seenCounts = new Map();
  const results = [];

  nonEmptyLines.forEach((line, index) => {
    const validated = validateIdentifier(line, currentYear);
    const key = validated.normalized || line.toUpperCase();
    const prevCount = seenCounts.get(key) || 0;
    const occurrence = prevCount + 1;
    seenCounts.set(key, occurrence);

    results.push({
      id: `${index + 1}-${key}`,
      lineNumber: index + 1,
      ...validated,
      isDuplicate: occurrence > 1,
      occurrence,
    });
  });

  // Annotate totalOccurrences for every item
  const finalResults = results.map((item) => {
    const key = item.normalized || item.original.toUpperCase();
    return {
      ...item,
      totalOccurrences: seenCounts.get(key) || 1,
    };
  });

  const duplicateCount = finalResults.filter((r) => r.isDuplicate).length;
  const uniqueIdentifiers = seenCounts.size;
  const exceedsRecommendedLimit = nonEmptyLines.length > MAX_RECOMMENDED_IDENTIFIERS;

  return {
    results: finalResults,
    meta: {
      totalLines: lines.length,
      totalIdentifiers: finalResults.length,
      uniqueIdentifiers,
      blankLinesIgnored: lines.length - nonEmptyLines.length,
      duplicateCount,
      exceedsRecommendedLimit,
      maxRecommended: MAX_RECOMMENDED_IDENTIFIERS,
    },
  };
}
