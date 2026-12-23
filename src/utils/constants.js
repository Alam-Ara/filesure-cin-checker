/**
 * Official MCA (Ministry of Corporate Affairs) mappings and constants
 * for Indian CIN and LLPIN structural validation.
 */

export const LISTING_STATUS_CODES = {
  L: 'Listed',
  U: 'Unlisted',
};

/**
 * MCA CIN State / Union Territory Jurisdiction Codes (Characters 7-8).
 * Includes standard MCA codes and documented legacy/updated equivalents.
 */
export const STATE_CODES = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CG: 'Chhattisgarh',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Daman and Diu',
  DL: 'Delhi',
  DN: 'Dadra and Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  TS: 'Telangana',
  UK: 'Uttarakhand',
  UP: 'Uttar Pradesh',
  UR: 'Uttarakhand',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
};

/**
 * MCA CIN Company Type / Ownership Classification Codes (Characters 13-15).
 */
export const COMPANY_TYPE_CODES = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  NPL: 'Not-for-Profit / Section 8 Company',
  FTC: 'Subsidiary of a Foreign Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FLC: 'Financial Lease Company (Public Limited)',
  ULL: 'Public Limited Company with Unlimited Liability',
  ULT: 'Private Limited Company with Unlimited Liability',
  GAP: 'General Association (Public)',
  GAT: 'General Association (Private)',
};

export const MIN_INCORPORATION_YEAR = 1850;
export const MAX_RECOMMENDED_IDENTIFIERS = 500;

export const SAMPLE_IDENTIFIERS = [
  'L17110MH1973PLC019786',
  'U74999DL2020PTC123456',
  'u72900ka2018opc098765',
  'AAA-1234',
  'aab5678',
  'U74999XX2020PTC123456',
  'U74999MH2020XYZ123456',
  'X17110MH1973PLC019786',
  'L17110MH1973PLC019786',
  '12A-99B4',
  'U74999MH2020PTC123',
].join('\n');
