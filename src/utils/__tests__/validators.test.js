import { describe, expect, it } from 'vitest';
import { validateCIN } from '../cinValidator.js';
import { validateLLPIN } from '../llpinValidator.js';
import { validateBatch, validateIdentifier } from '../identifierValidator.js';
import { escapeCsvCell, generateResultsCsv } from '../csvExport.js';

describe('CIN Validation Engine', () => {
  it('validates a structurally valid listed CIN', () => {
    const res = validateCIN('L17110MH1973PLC019786', 2026);
    expect(res.isValid).toBe(true);
    expect(res.validityCategory).toBe('structurally_valid');
    expect(res.entityType).toBe('Company');
    expect(res.listedStatus).toBe('Listed');
    expect(res.state).toBe('Maharashtra (MH)');
    expect(res.incorporationYear).toBe('1973');
    expect(res.companyType).toBe('Public Limited Company (PLC)');
    expect(res.errors).toEqual([]);
  });

  it('normalizes leading/trailing whitespace and lowercase in CIN', () => {
    const res = validateCIN('  u72900ka2018opc098765  ', 2026);
    expect(res.isValid).toBe(true);
    expect(res.normalized).toBe('U72900KA2018OPC098765');
    expect(res.listedStatus).toBe('Unlisted');
    expect(res.state).toBe('Karnataka (KA)');
    expect(res.companyType).toBe('One Person Company (OPC)');
  });

  it('rejects internal whitespace in CIN rather than silently stripping it', () => {
    const res = validateCIN('L17110 MH1973PLC019786', 2026);
    expect(res.isValid).toBe(false);
    expect(res.validityCategory).toBe('invalid_format');
    expect(res.errors[0]).toContain('Invalid length: Expected 21 characters (received 22)');
  });

  it('rejects boundary CIN lengths (20 and 22 characters)', () => {
    const len20 = validateCIN('L17110MH1973PLC01978', 2026);
    const len22 = validateCIN('L17110MH1973PLC0197861', 2026);
    expect(len20.isValid).toBe(false);
    expect(len20.errors[0]).toContain('received 20');
    expect(len22.isValid).toBe(false);
    expect(len22.errors[0]).toContain('received 22');
  });

  it('rejects invalid characters in every CIN segment simultaneously', () => {
    const res = validateCIN('917A101220X0P1C01978Z', 2026);
    expect(res.isValid).toBe(false);
    expect(res.validityCategory).toBe('invalid_format');
    expect(res.errors.length).toBe(6);
    expect(res.errors.some((e) => e.includes('Invalid listing character'))).toBe(true);
    expect(res.errors.some((e) => e.includes('Industry code'))).toBe(true);
    expect(res.errors.some((e) => e.includes('State code'))).toBe(true);
    expect(res.errors.some((e) => e.includes('Invalid incorporation year'))).toBe(true);
    expect(res.errors.some((e) => e.includes('Company type code'))).toBe(true);
    expect(res.errors.some((e) => e.includes('Registration number'))).toBe(true);
  });

  it('supports historical and current MCA state codes (OR/OD, TS/TG, CT/CG, UT/UR/UK, LA, DN, DD)', () => {
    const codes = ['OR', 'OD', 'TS', 'TG', 'CT', 'CG', 'UT', 'UR', 'UK', 'LA', 'DN', 'DD'];
    for (const code of codes) {
      const res = validateCIN(`U74999${code}2020PTC123456`, 2026);
      expect(res.isValid).toBe(true);
      expect(res.state).toContain(`(${code})`);
    }
  });

  it('supports FLC as Financial Lease Company (Public Limited) and OPC as One Person Company', () => {
    const flc = validateCIN('U65910MH1995FLC012345', 2026);
    const opc = validateCIN('U74999MH2022OPC123456', 2026);
    expect(flc.isValid).toBe(true);
    expect(flc.companyType).toBe('Financial Lease Company (Public Limited) (FLC)');
    expect(opc.isValid).toBe(true);
    expect(opc.companyType).toBe('One Person Company (OPC)');
  });

  it('distinguishes unknown state code as valid format with unrecognized code', () => {
    const res = validateCIN('U74999XX2020PTC123456', 2026);
    expect(res.isValid).toBe(false);
    expect(res.validityCategory).toBe('valid_format_unrecognized_code');
    expect(res.state).toBe('Not applicable');
    expect(res.errors).toEqual(['Unknown state code "XX".']);
  });

  it('distinguishes unsupported company type code as valid format with unrecognized code', () => {
    const res = validateCIN('U74999MH2020XYZ123456', 2026);
    expect(res.isValid).toBe(false);
    expect(res.validityCategory).toBe('valid_format_unrecognized_code');
    expect(res.companyType).toBe('Not applicable');
    expect(res.errors).toEqual(['Unsupported company type code "XYZ".']);
  });

  it('rejects implausible and future incorporation years', () => {
    const tooOld = validateCIN('U74999MH1849PTC123456', 2026);
    const minBoundary = validateCIN('U74999MH1850PTC123456', 2026);
    const future = validateCIN('U74999MH2027PTC123456', 2026);
    expect(tooOld.isValid).toBe(false);
    expect(minBoundary.isValid).toBe(true);
    expect(future.isValid).toBe(false);
    expect(future.errors[0]).toContain('Must be between 1850 and 2026');
  });
});

describe('LLPIN Validation Engine', () => {
  it('validates standard LLPIN and does not invent state/year/listed status', () => {
    const res = validateLLPIN('AAA-1234');
    expect(res.isValid).toBe(true);
    expect(res.entityType).toBe('LLP');
    expect(res.normalized).toBe('AAA-1234');
    expect(res.listedStatus).toBe('Not encoded');
    expect(res.state).toBe('Not encoded');
    expect(res.incorporationYear).toBe('Not encoded');
    expect(res.companyType).toBe('Not applicable');
    expect(res.errors).toEqual([]);
  });

  it('normalizes lowercase and documented separator variations in LLPIN', () => {
    expect(validateLLPIN('aab5678')).toMatchObject({ isValid: true, normalized: 'AAB-5678' });
    expect(validateLLPIN('  aac 9012 ')).toMatchObject({ isValid: true, normalized: 'AAC-9012' });
    expect(validateLLPIN('aad - 3456')).toMatchObject({ isValid: true, normalized: 'AAD-3456' });
  });

  it('rejects malformed separators and unexpected characters in LLPIN', () => {
    expect(validateLLPIN('AAA_1234').isValid).toBe(false);
    expect(validateLLPIN('AAA/1234').isValid).toBe(false);
    expect(validateLLPIN('A A A 1234').isValid).toBe(false);
    expect(validateLLPIN('AAA--1234').isValid).toBe(false);
  });

  it('reports precise errors for invalid LLPIN sections', () => {
    const res = validateLLPIN('12A-99B4');
    expect(res.isValid).toBe(false);
    expect(res.errors.some((e) => e.includes('prefix'))).toBe(true);
    expect(res.errors.some((e) => e.includes('suffix'))).toBe(true);
  });

  it('rejects invalid LLPIN length', () => {
    const res = validateLLPIN('AA-123');
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toContain('Invalid LLPIN segment lengths');
  });
});

describe('Batch Validation, Routing & CSV Export', () => {
  it('routes long hyphenated strings to CIN rather than LLPIN', () => {
    const res = validateIdentifier('L17110MH-1973PLC019786', 2026);
    expect(res.entityType).toBe('Company');
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toContain('Invalid length: Expected 21 characters');
  });

  it('handles blank lines, whitespace, duplicates, and mixed CIN/LLPIN input', () => {
    const input = [
      '  L17110MH1973PLC019786 ',
      '',
      'aaa-1234',
      '   ',
      'l17110mh1973plc019786',
      'AAA1234',
      'INVALID',
    ].join('\n');

    const { results, meta } = validateBatch(input, 2026);
    expect(meta.totalIdentifiers).toBe(5);
    expect(meta.blankLinesIgnored).toBe(2);
    expect(meta.duplicateCount).toBe(2);
    expect(results[0].entityType).toBe('Company');
    expect(results[1].entityType).toBe('LLP');
    expect(results[2].isDuplicate).toBe(true);
    expect(results[3].isDuplicate).toBe(true);
    expect(results[4].isValid).toBe(false);
  });

  it('handles 500 identifiers and flags > 500', () => {
    const lines500 = Array.from({ length: 500 }, (_, i) => {
      const reg = String(i + 1).padStart(6, '0');
      return `U74999MH2020PTC${reg}`;
    }).join('\n');

    const batch500 = validateBatch(lines500, 2026);
    expect(batch500.meta.totalIdentifiers).toBe(500);
    expect(batch500.meta.exceedsRecommendedLimit).toBe(false);
    expect(batch500.results.every((r) => r.isValid)).toBe(true);

    const batch501 = validateBatch(`${lines500}\nAAA-1234`, 2026);
    expect(batch501.meta.totalIdentifiers).toBe(501);
    expect(batch501.meta.exceedsRecommendedLimit).toBe(true);
  });

  it('includes segment breakdown highlighting for valid and invalid CINs and LLPINs', () => {
    const badCin = validateCIN('X17110XX2020XYZ123456', 2026);
    expect(badCin.segments).toHaveLength(6);
    expect(badCin.segments[0]).toEqual({ label: 'Listing', value: 'X', isValid: false });
    expect(badCin.segments[1]).toEqual({ label: 'Industry', value: '17110', isValid: true });
    expect(badCin.segments[2]).toEqual({ label: 'State', value: 'XX', isValid: false });
    expect(badCin.segments[3]).toEqual({ label: 'Year', value: '2020', isValid: true });
    expect(badCin.segments[4]).toEqual({ label: 'Type', value: 'XYZ', isValid: false });
    expect(badCin.segments[5]).toEqual({ label: 'Reg. No.', value: '123456', isValid: true });

    const badLlp = validateLLPIN('12A-99B4');
    expect(badLlp.segments).toEqual([
      { label: 'Prefix', value: '12A', isValid: false },
      { label: 'Separator', value: '-', isValid: true },
      { label: 'Suffix', value: '99B4', isValid: false },
    ]);
  });

  it('tracks uniqueIdentifiers separately from totalIdentifiers in batch metadata', () => {
    const { meta } = validateBatch(
      'L17110MH1973PLC019786\nl17110mh1973plc019786\nAAA-1234\naaa1234',
      2026
    );
    expect(meta.totalIdentifiers).toBe(4);
    expect(meta.uniqueIdentifiers).toBe(2);
    expect(meta.duplicateCount).toBe(2);
  });

  it('escapes CSV cells with commas, quotes, and newlines properly and includes all required fields', () => {
    expect(escapeCsvCell('a,b')).toBe('"a,b"');
    expect(escapeCsvCell('say "hi"')).toBe('"say ""hi"""');
    const { results } = validateBatch(
      'L17110MH1973PLC019786\nl17110mh1973plc019786\naaa5678\nX17110MH1973PLC019786',
      2026
    );
    const csv = generateResultsCsv(results);
    expect(csv).toContain(
      'Line,Original Identifier,Normalized Identifier,Entity Type,Status,Validity Category,Listed Status,State,Year of Incorporation,Company Type,Duplicate,Validation Errors'
    );
    expect(csv).toContain('l17110mh1973plc019786,L17110MH1973PLC019786,Company,Valid');
    expect(csv).toContain(',Yes,None');
    expect(csv).toContain('aaa5678,AAA-5678,LLP,Valid,structurally_valid,Not encoded,Not encoded,Not encoded,Not applicable,No,None');
    expect(csv).toContain('Invalid listing character');
  });
});
