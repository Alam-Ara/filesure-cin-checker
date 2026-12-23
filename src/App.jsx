import { useMemo, useState } from 'react';
import { Header } from './components/Header.jsx';
import { CINInput } from './components/CINInput.jsx';
import { SummaryCards } from './components/SummaryCards.jsx';
import { FilterBar } from './components/FilterBar.jsx';
import { ResultsTable } from './components/ResultsTable.jsx';
import { validateBatch } from './utils/identifierValidator.js';
import { downloadResultsCsv } from './utils/csvExport.js';
import { SAMPLE_IDENTIFIERS } from './utils/constants.js';
import './App.css';

function App() {
  const [rawInput, setRawInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [batchOutput, setBatchOutput] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [entityFilter, setEntityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('line');

  const handleCheck = () => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      setInputError('Please enter at least one CIN or LLPIN to validate.');
      return;
    }

    setInputError('');
    const output = validateBatch(rawInput);
    setBatchOutput(output);
  };

  const handleLoadSample = () => {
    setRawInput(SAMPLE_IDENTIFIERS);
    setInputError('');
  };

  const handleClearInput = () => {
    setRawInput('');
    setInputError('');
  };

  const handleResetResults = () => {
    setBatchOutput(null);
    setSearchQuery('');
    setStatusFilter('all');
    setEntityFilter('all');
    setSortBy('line');
  };

  const filteredAndSortedResults = useMemo(() => {
    if (!batchOutput) return [];

    const query = searchQuery.trim().toLowerCase();

    const filtered = batchOutput.results.filter((item) => {
      if (statusFilter === 'valid' && !item.isValid) return false;
      if (statusFilter === 'invalid' && item.isValid) return false;
      if (entityFilter !== 'all' && item.entityType !== entityFilter) return false;

      if (query) {
        const haystack = [
          item.original,
          item.normalized,
          item.entityType,
          item.state,
          item.incorporationYear,
          item.companyType,
          ...item.errors,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === 'status') {
        if (a.isValid !== b.isValid) return a.isValid ? -1 : 1;
      } else if (sortBy === 'entity') {
        const cmp = a.entityType.localeCompare(b.entityType);
        if (cmp !== 0) return cmp;
      } else if (sortBy === 'state') {
        const cmp = a.state.localeCompare(b.state);
        if (cmp !== 0) return cmp;
      } else if (sortBy === 'year') {
        const cmp = b.incorporationYear.localeCompare(a.incorporationYear);
        if (cmp !== 0) return cmp;
      }
      return a.lineNumber - b.lineNumber;
    });

    return sorted;
  }, [batchOutput, searchQuery, statusFilter, entityFilter, sortBy]);

  return (
    <div className="fs-app">
      <Header />

      <main className="fs-main">
        <CINInput
          value={rawInput}
          onChange={(val) => {
            setRawInput(val);
            if (inputError && val.trim()) setInputError('');
          }}
          onCheck={handleCheck}
          onLoadSample={handleLoadSample}
          onClear={handleClearInput}
          inputError={inputError}
        />

        {batchOutput && (
          <section className="fs-results-section" aria-label="Validation Results">
            <SummaryCards results={batchOutput.results} />

            <div className="fs-card fs-results-card">
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                entityFilter={entityFilter}
                onEntityFilterChange={setEntityFilter}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onExportCsv={() => downloadResultsCsv(filteredAndSortedResults)}
                onReset={handleResetResults}
                filteredCount={filteredAndSortedResults.length}
                totalCount={batchOutput.results.length}
              />

              <ResultsTable results={filteredAndSortedResults} />
            </div>
          </section>
        )}
      </main>

      <footer className="fs-footer">
        <p>
          FileSure CIN &amp; LLPIN Checker &mdash; Structural format validation based on Ministry of
          Corporate Affairs (MCA) specifications. Format validity does not confirm active MCA
          registration.
        </p>
      </footer>
    </div>
  );
}

export default App;
