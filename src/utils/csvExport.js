/**
 * Escapes a single CSV field according to RFC 4180.
 */
export function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates a CSV string from an array of validation result objects.
 */
export function generateResultsCsv(results) {
  const headers = [
    'Line',
    'Original Identifier',
    'Normalized Identifier',
    'Entity Type',
    'Status',
    'Validity Category',
    'Listed Status',
    'State',
    'Year of Incorporation',
    'Company Type',
    'Duplicate',
    'Validation Errors',
  ];

  const rows = results.map((r) => [
    r.lineNumber,
    r.original,
    r.normalized,
    r.entityType,
    r.isValid ? 'Valid' : 'Invalid',
    r.validityCategory,
    r.listedStatus,
    r.state,
    r.incorporationYear,
    r.companyType,
    r.isDuplicate ? 'Yes' : 'No',
    r.errors.length > 0 ? r.errors.join(' | ') : 'None',
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');
}

/**
 * Triggers a browser download of the CSV content.
 */
export function downloadResultsCsv(results, filename = 'filesure-cin-llpin-results.csv') {
  const csvContent = generateResultsCsv(results);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
