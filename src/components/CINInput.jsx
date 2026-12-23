import { useMemo } from 'react';
import {
  CheckCircle2,
  FileSpreadsheet,
  Trash2,
  AlertTriangle,
  CopyCheck,
} from 'lucide-react';
import { MAX_RECOMMENDED_IDENTIFIERS } from '../utils/constants.js';
import { validateIdentifier } from '../utils/identifierValidator.js';

export function CINInput({
  value,
  onChange,
  onCheck,
  onLoadSample,
  onClear,
  inputError,
}) {
  const stats = useMemo(() => {
    const lines = value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    const normalizedSet = new Set(
      lines.map((l) => {
        const validated = validateIdentifier(l);
        return validated.normalized || l.toUpperCase();
      })
    );
    return {
      count: lines.length,
      uniqueCount: normalizedSet.size,
      duplicateCount: lines.length - normalizedSet.size,
      exceedsLimit: lines.length > MAX_RECOMMENDED_IDENTIFIERS,
    };
  }, [value]);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onCheck();
    }
  };

  return (
    <section className="fs-card fs-input-card" aria-labelledby="input-heading">
      <div className="fs-input-header">
        <div>
          <h1 id="input-heading" className="fs-section-title">
            Bulk CIN &amp; LLPIN Validator
          </h1>
          <p className="fs-section-subtitle">
            CINs (21 characters) or LLPINs (3 letters + 4 digits), one per line.
          </p>
        </div>

        <div className="fs-input-actions-top">
          <button
            type="button"
            className="fs-btn fs-btn-secondary"
            onClick={onLoadSample}
          >
            <FileSpreadsheet size={16} aria-hidden="true" />
            Load Sample Data
          </button>
          <button
            type="button"
            className="fs-btn fs-btn-ghost"
            onClick={onClear}
            disabled={!value.trim()}
          >
            <Trash2 size={16} aria-hidden="true" />
            Clear Input
          </button>
        </div>
      </div>

      <div className="fs-textarea-wrap">
        <label htmlFor="identifiers-textarea" className="sr-only">
          Enter CINs and LLPINs, one per line
        </label>
        <textarea
          id="identifiers-textarea"
          className={`fs-textarea ${inputError ? 'fs-textarea-error' : ''}`}
          rows={7}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            'Paste CINs or LLPINs here (one per line)...\nExample:\nL17110MH1973PLC019786\nU74999DL2020PTC123456\nAAA-1234'
          }
          spellCheck={false}
          aria-describedby="input-meta-bar"
        />
      </div>

      {inputError && (
        <div className="fs-alert fs-alert-error" role="alert">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>{inputError}</span>
        </div>
      )}

      {stats.exceedsLimit && (
        <div className="fs-alert fs-alert-warning" role="status">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Large batch detected ({stats.count} identifiers). For optimal browser performance,
            batches up to {MAX_RECOMMENDED_IDENTIFIERS} identifiers are recommended.
          </span>
        </div>
      )}

      <div id="input-meta-bar" className="fs-input-footer">
        <div className="fs-input-counters">
          <span className="fs-counter-pill">
            <strong>{stats.count}</strong> submitted &middot;{' '}
            <strong>{stats.uniqueCount}</strong> unique
          </span>
          {stats.duplicateCount > 0 && (
            <span className="fs-counter-pill fs-counter-pill-warn">
              <CopyCheck size={14} aria-hidden="true" />
              {stats.duplicateCount} duplicate{stats.duplicateCount > 1 ? 's' : ''} detected
            </span>
          )}
          <span className="fs-shortcut-hint">Tip: Press Ctrl + Enter to validate</span>
        </div>

        <button
          type="button"
          className="fs-btn fs-btn-primary"
          onClick={onCheck}
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          Check Identifiers
        </button>
      </div>
    </section>
  );
}
