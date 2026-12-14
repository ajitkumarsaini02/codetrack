import { useState } from "react";
import { CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import Header from "../../components/Header";
import { useAuth } from "../../hooks/useAuth";
import { filterSheetProblem } from "./sheetHelpers";
import { useSheetsState } from "./useSheetsState";
import SheetSelectorGrid from "./SheetSelectorGrid";
import SheetOverviewPanel from "./SheetOverviewPanel";
import SheetToolbar from "./SheetToolbar";
import SheetPhaseCard from "./SheetPhaseCard";

const Sheets = () => {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const state = useSheetsState(isAuthenticated);

  const hasFilter = Boolean(search.trim() || difficultyFilter !== "All" || statusFilter !== "All");
  const filterFn = (prob) => filterSheetProblem(prob, search, difficultyFilter, statusFilter);

  const expandAllPhases = () => {
    if (!state.currentSheet?.phases) return;
    const all = {};
    state.currentSheet.phases.forEach((p) => { all[p.phaseId] = true; });
    state.setExpandedPhases(all);
  };

  return (
    <div className="page">
      <Header title="DSA Mastery Sheets" subtitle="Topic-wise curated roadmaps with progress tracking across LeetCode and Codeforces." />
      {state.toastMessage.text && (
        <div className={`form-alert ${state.toastMessage.type === "error" ? "error" : "success"}`}>
          {state.toastMessage.type === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{state.toastMessage.text}</span>
        </div>
      )}

      <SheetSelectorGrid
        sheetsList={state.sheetsList}
        selectedSheetId={state.selectedSheetId}
        currentSheet={state.currentSheet}
        onSelect={state.setSelectedSheetId}
      />
      {state.currentSheet && <SheetOverviewPanel currentSheet={state.currentSheet} />}
      <SheetToolbar
        search={search} setSearch={setSearch}
        difficultyFilter={difficultyFilter} setDifficultyFilter={setDifficultyFilter}
        statusFilter={statusFilter} setStatusFilter={setStatusFilter}
        onExpandAll={expandAllPhases} onCollapseAll={() => state.setExpandedPhases({})}
      />

      {state.loading ? (
        <div className="panel loading-state sheet-loading-panel">
          <Sparkles size={28} className="spinner" /><p>Loading curated sheet questions...</p>
        </div>
      ) : (
        <div className="sheet-phases-container">
          {state.currentSheet?.phases?.map((phase) => (
            <SheetPhaseCard
              key={phase.phaseId}
              phase={phase}
              isExpanded={Boolean(state.expandedPhases[phase.phaseId])}
              expandedTopics={state.expandedTopics}
              hasFilter={hasFilter}
              filterFn={filterFn}
              onTogglePhase={(id) => state.setExpandedPhases((p) => ({ ...p, [id]: !p[id] }))}
              onToggleTopic={(pid, tid) => state.setExpandedTopics((t) => ({ ...t, [`${pid}_${tid}`]: !t[`${pid}_${tid}`] }))}
              onToggleSolved={state.handleToggleSolved}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Sheets;
