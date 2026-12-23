import {
  Layers,
  Fingerprint,
  CheckCircle2,
  XCircle,
  Building2,
  Briefcase,
} from 'lucide-react';

export function SummaryCards({ results }) {
  const total = results.length;
  const unique = new Set(results.map((r) => r.normalized || r.original.toUpperCase())).size;
  const duplicates = results.filter((r) => r.isDuplicate).length;
  const valid = results.filter((r) => r.isValid).length;
  const invalid = total - valid;
  const companies = results.filter((r) => r.entityType === 'Company').length;
  const llps = results.filter((r) => r.entityType === 'LLP').length;

  const cards = [
    {
      label: 'Total Submitted',
      value: total,
      subtext: duplicates > 0 ? `${duplicates} duplicate${duplicates > 1 ? 's' : ''}` : 'No duplicates',
      icon: Layers,
      tone: 'neutral',
    },
    {
      label: 'Unique Identifiers',
      value: unique,
      subtext: duplicates > 0 ? 'Duplicates excluded' : 'All unique',
      icon: Fingerprint,
      tone: duplicates > 0 ? 'warning' : 'neutral',
    },
    {
      label: 'Valid Entries',
      value: valid,
      icon: CheckCircle2,
      tone: 'success',
    },
    {
      label: 'Invalid Entries',
      value: invalid,
      icon: XCircle,
      tone: 'danger',
    },
    {
      label: 'Companies (CIN)',
      value: companies,
      icon: Building2,
      tone: 'info',
    },
    {
      label: 'LLPs (LLPIN)',
      value: llps,
      icon: Briefcase,
      tone: 'accent',
    },
  ];

  return (
    <section className="fs-summary-grid" aria-label="Validation Summary">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className={`fs-summary-card fs-tone-${card.tone}`}>
            <div className="fs-summary-top">
              <span className="fs-summary-label">{card.label}</span>
              <span className="fs-summary-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
            </div>
            <div className="fs-summary-value">{card.value}</div>
            {card.subtext && <div className="fs-summary-subtext">{card.subtext}</div>}
          </div>
        );
      })}
    </section>
  );
}
