import { Fragment, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { ErrorDetails } from './ErrorDetails.jsx';

export function ResultsTable({ results }) {
  const [expandedIds, setExpandedIds] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (item) => {
    const summaryText = [
      `Identifier: ${item.normalized} (Original: ${item.original})`,
      `Entity: ${item.entityType}`,
      `Status: ${item.isValid ? 'Valid' : 'Invalid'} (${item.validityCategory})`,
      `Listed: ${item.listedStatus}`,
      `State: ${item.state}`,
      `Year: ${item.incorporationYear}`,
      `Company Type: ${item.companyType}`,
      item.errors.length > 0 ? `Errors: ${item.errors.join('; ')}` : 'Errors: None',
    ].join(' | ');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  if (results.length === 0) {
    return (
      <div className="fs-empty-state">
        <p>No identifiers match your current search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="fs-results-container">
      {/* Desktop Table */}
      <div className="fs-table-scroll">
        <table className="fs-table">
          <thead>
            <tr>
              <th>Identifier</th>
              <th>Entity</th>
              <th>Status</th>
              <th>Listed</th>
              <th>State</th>
              <th>Year</th>
              <th>Company Type</th>
              <th className="fs-th-actions">Details</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <Fragment key={item.id}>
                  <tr className={item.isValid ? 'fs-row-valid' : 'fs-row-invalid'}>
                    <td>
                      <div className="fs-id-cell">
                        <code className="fs-id-code">{item.normalized || item.original}</code>
                        {item.original !== item.normalized && (
                          <span className="fs-sub-text">Input: {item.original}</span>
                        )}
                        {item.isDuplicate && (
                          <span className="fs-dup-badge">Duplicate #{item.occurrence}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="fs-entity-pill">{item.entityType}</span>
                    </td>
                    <td>
                      {item.isValid ? (
                        <span className="fs-status-badge fs-status-valid">
                          <CheckCircle2 size={14} aria-hidden="true" />
                          Valid
                        </span>
                      ) : (
                        <span className="fs-status-badge fs-status-invalid">
                          {item.validityCategory === 'valid_format_unrecognized_code' ? (
                            <AlertTriangle size={14} aria-hidden="true" />
                          ) : (
                            <XCircle size={14} aria-hidden="true" />
                          )}
                          Invalid ({item.errors.length})
                        </span>
                      )}
                    </td>
                    <td>{item.listedStatus}</td>
                    <td>{item.state}</td>
                    <td>{item.incorporationYear}</td>
                    <td>{item.companyType}</td>
                    <td>
                      <div className="fs-row-actions">
                        <button
                          type="button"
                          className="fs-icon-btn"
                          onClick={() => handleCopy(item)}
                          title="Copy result summary"
                          aria-label={`Copy result for ${item.normalized}`}
                        >
                          {copiedId === item.id ? (
                            <Check size={15} className="fs-copy-ok" />
                          ) : (
                            <Copy size={15} />
                          )}
                        </button>
                        <button
                          type="button"
                          className="fs-expand-btn"
                          onClick={() => toggleExpand(item.id)}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? 'Hide' : item.isValid ? 'Info' : 'Errors'}
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr className="fs-expanded-row">
                      <td colSpan={8}>
                        <ErrorDetails item={item} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="fs-mobile-cards">
        {results.map((item) => {
          const isExpanded = Boolean(expandedIds[item.id]);
          return (
            <article
              key={item.id}
              className={`fs-mobile-card ${item.isValid ? 'fs-row-valid' : 'fs-row-invalid'}`}
            >
              <div className="fs-mobile-card-header">
                <div>
                  <code className="fs-id-code">{item.normalized || item.original}</code>
                  <div className="fs-mobile-badges">
                    <span className="fs-entity-pill">{item.entityType}</span>
                    {item.isValid ? (
                      <span className="fs-status-badge fs-status-valid">
                        <CheckCircle2 size={13} aria-hidden="true" />
                        Valid
                      </span>
                    ) : (
                      <span className="fs-status-badge fs-status-invalid">
                        <XCircle size={13} aria-hidden="true" />
                        Invalid ({item.errors.length})
                      </span>
                    )}
                    {item.isDuplicate && (
                      <span className="fs-dup-badge">Duplicate #{item.occurrence}</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="fs-icon-btn"
                  onClick={() => handleCopy(item)}
                  aria-label={`Copy result for ${item.normalized}`}
                >
                  {copiedId === item.id ? (
                    <Check size={16} className="fs-copy-ok" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              <dl className="fs-mobile-meta">
                <div>
                  <dt>Listed</dt>
                  <dd>{item.listedStatus}</dd>
                </div>
                <div>
                  <dt>State</dt>
                  <dd>{item.state}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{item.incorporationYear}</dd>
                </div>
                <div>
                  <dt>Company Type</dt>
                  <dd>{item.companyType}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="fs-expand-btn fs-expand-btn-full"
                onClick={() => toggleExpand(item.id)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? 'Hide Details' : item.isValid ? 'View Details' : 'View Errors'}
                {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {isExpanded && <ErrorDetails item={item} />}
            </article>
          );
        })}
      </div>
    </div>
  );
}
