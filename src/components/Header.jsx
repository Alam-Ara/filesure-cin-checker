import { ShieldCheck, Info } from 'lucide-react';

export function Header() {
  return (
    <header className="fs-header">
      <div className="fs-header-inner">
        <div className="fs-brand">
          <div className="fs-brand-icon" aria-hidden="true">
            <ShieldCheck size={24} strokeWidth={2.2} />
          </div>
          <div>
            <div className="fs-brand-title-row">
              <span className="fs-brand-name">FileSure</span>
              <span className="fs-brand-divider" aria-hidden="true">/</span>
              <span className="fs-brand-product">CIN &amp; LLPIN Checker</span>
            </div>
            <p className="fs-brand-tagline">
              Indian Corporate &amp; LLP Identifier Structural Validator
            </p>
          </div>
        </div>

        <div className="fs-header-badge" title="Validates MCA structural format only">
          <Info size={15} aria-hidden="true" />
          <span>Format Validation Only &bull; No Live MCA Lookup</span>
        </div>
      </div>
    </header>
  );
}
