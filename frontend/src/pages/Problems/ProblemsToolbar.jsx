import { Plus, Search, X } from "lucide-react";
import Button from "../../components/Button";

const ProblemsToolbar = ({
  search,
  setSearch,
  difficulty,
  setDifficulty,
  status,
  setStatus,
  onOpenModal,
}) => (
  <div className="sheet-toolbar">
    <div className="sheet-search-box">
      <Search size={18} className="sheet-search-icon" />
      <input
        type="text"
        placeholder="Search problems or topics..."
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
      <select className="sheet-filter-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="All">All Difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </div>

    <div className="sheet-select-wrapper">
      <select className="sheet-filter-select" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="All">All Statuses</option>
        <option value="Todo">Todo</option>
        <option value="Attempted">Attempted</option>
        <option value="Solved">Solved</option>
      </select>
    </div>

    <div className="sheet-toolbar-actions">
      <Button onClick={onOpenModal}><Plus size={16} /> Add Problem</Button>
    </div>
  </div>
);

export default ProblemsToolbar;
