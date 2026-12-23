import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';

const CATEGORY_LABELS = {
  structurally_valid: 'Structurally Valid Identifier',
  valid_format_unrecognized_code: 'Valid Format — Unrecognized Code',
  invalid_format: 'Invalid Format',
};

export function ErrorDetails({ item }) {
  const categoryLabel = CATEGORY_LABELS[item.validityCategory] || 'Validation Details';

  return (
    <div className="fs-details-panel">
      <div className="fs-details-grid">
        <div>
          <span className="fs-details-label">Original Input</span>
          <code className="fs-code-inline">{item.original}</code>
        </div>
        <div>
          <span className="fs-details-label">Normalized Value</span>
          <code className="fs-code-inline">{item.normalized}</code>
        </div>
        <div>
          <span className="fs-details-label">Classification</span>
          <span className={`fs-category-tag fs-cat-${item.validityCategory}`}>
            {item.validityCategory === 'structurally_valid' ? (
              <CheckCircle2 size={14} aria-hidden="true" />
            ) : item.validityCategory === 'valid_format_unrecognized_code' ? (
              <HelpCircle size={14} aria-hidden="true" />
            ) : (
              <AlertCircle size={14} aria-hidden="true" />
            )}
            {categoryLabel}
          </span>
        </div>
      </div>

      {item.segments && item.segments.length > 0 && (
        <div className="fs-segments-wrap">
          <span className="fs-details-label">Segment Breakdown</span>
          <div className="fs-segments-row">
            {item.segments.map((seg, idx) => (
              <div
                key={`${seg.label}-${idx}`}
                className={`fs-segment-chip ${
                  seg.isValid ? 'fs-seg-valid' : 'fs-seg-invalid'
                }`}
              >
                <span className="fs-seg-label">{seg.label}</span>
                <code className="fs-seg-value">{seg.value}</code>
              </div>
            ))}
          </div>
        </div>
      )}

      {item.errors.length > 0 ? (
        <div className="fs-errors-list-wrap">
          <span className="fs-details-label">Exact Validation Errors ({item.errors.length})</span>
          <ul className="fs-errors-list">
            {item.errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="fs-details-note">
          All structural segments match the official MCA format specification. Note: Structural
          validity does not confirm active registration on the MCA portal.
        </p>
      )}
    </div>
  );
}
