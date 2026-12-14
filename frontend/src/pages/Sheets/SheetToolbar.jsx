import { Search, ChevronsDown, ChevronsUp, X } from "lucide-react";

const SheetToolbar = ({
  search,
  setSearch,
  difficultyFilter,
  setDifficultyFilter,
  statusFilter,
  setStatusFilter,
  onExpandAll,
  onCollapseAll,
}) => (
  <section className="panel sheet-toolbar-panel">
    <div className="sheet-toolbar">
      <div className="sheet-search-box">
        <Search size={18} className="sheet-search-icon" />
        <input
          type="text"
          placeholder="Search problems, topics or question ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sheet-search-input"
        />
        {search && (
          <button type="button" className="sheet-search-clear" onClick={() => setSearch("")} title="Clear search">
            <X size={15} />
          </button>
        )}
      </div>

      <div className="sheet-select-wrapper">
        <select className="sheet-filter-select" value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)} aria-label="Filter by difficulty">
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="sheet-select-wrapper">
        <select className="sheet-filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
          <option value="All">All Statuses</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
        </select>
      </div>

      <div className="sheet-toolbar-actions">
        <button type="button" className="sheet-action-btn" onClick={onExpandAll} title="Expand all phases">
          <ChevronsDown size={15} /><span>Expand All</span>
        </button>
        <button type="button" className="sheet-action-btn" onClick={onCollapseAll} title="Collapse all phases">
          <ChevronsUp size={15} /><span>Collapse All</span>
        </button>
      </div>
    </div>
  </section>
);

export default SheetToolbar;
