import { Search, Download, RotateCcw, ArrowUpDown } from 'lucide-react';

export function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  entityFilter,
  onEntityFilterChange,
  sortBy,
  onSortChange,
  onExportCsv,
  onReset,
  filteredCount,
  totalCount,
}) {
  return (
    <div className="fs-filter-bar">
      <div className="fs-filter-controls">
        <div className="fs-search-wrap">
          <Search size={16} className="fs-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="fs-input fs-search-input"
            placeholder="Search identifier, state, year, or error..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search validation results"
          />
        </div>

        <select
          className="fs-select"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Filter by validation status"
        >
          <option value="all">All Statuses</option>
          <option value="valid">Valid Only</option>
          <option value="invalid">Invalid Only</option>
        </select>

        <select
          className="fs-select"
          value={entityFilter}
          onChange={(e) => onEntityFilterChange(e.target.value)}
          aria-label="Filter by entity type"
        >
          <option value="all">All Entities</option>
          <option value="Company">Company (CIN)</option>
          <option value="LLP">LLP (LLPIN)</option>
        </select>

        <div className="fs-sort-wrap">
          <ArrowUpDown size={15} className="fs-sort-icon" aria-hidden="true" />
          <select
            className="fs-select fs-select-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort results"
          >
            <option value="line">Sort: Input Order</option>
            <option value="status">Sort: Status (Valid First)</option>
            <option value="entity">Sort: Entity Type</option>
            <option value="state">Sort: State</option>
            <option value="year">Sort: Incorporation Year</option>
          </select>
        </div>
      </div>

      <div className="fs-filter-actions">
        <span className="fs-results-count">
          Showing {filteredCount} of {totalCount}
        </span>
        <button
          type="button"
          className="fs-btn fs-btn-secondary"
          onClick={onExportCsv}
          disabled={filteredCount === 0}
        >
          <Download size={16} aria-hidden="true" />
          Export CSV
        </button>
        <button
          type="button"
          className="fs-btn fs-btn-ghost"
          onClick={onReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Clear Results
        </button>
      </div>
    </div>
  );
}
