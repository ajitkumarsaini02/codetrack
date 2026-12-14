import { useState } from "react";
import { Plus, CheckCircle2, AlertCircle } from "lucide-react";
import Header from "../../components/Header";
import ProblemTable from "../../components/ProblemTable";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import { useAuth } from "../../hooks/useAuth";
import { useProblemsState } from "./useProblemsState";
import ProblemsToolbar from "./ProblemsToolbar";
import AddProblemModal from "./AddProblemModal";

const Problems = () => {
  const { isAuthenticated } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const state = useProblemsState(isAuthenticated);

  return (
    <div className="page">
      <Header title="Problems" subtitle="Manage and track your DSA practice questions." />

      {state.message.text && (
        <div className={`form-alert ${state.message.type === "error" ? "error" : "success"}`}>
          {state.message.type === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{state.message.text}</span>
        </div>
      )}

      <section className="panel sheet-toolbar-panel">
        <ProblemsToolbar
          search={state.search}
          setSearch={state.setSearch}
          difficulty={state.difficulty}
          setDifficulty={state.setDifficulty}
          status={state.status}
          setStatus={state.setStatus}
          onOpenModal={() => setShowAddModal(true)}
        />

        {state.filteredProblems.length > 0 ? (
          <ProblemTable
            problems={state.filteredProblems}
            onStatusChange={state.handleStatusChange}
            onDelete={state.handleDeleteProblem}
          />
        ) : (
          <EmptyState
            title="No problems tracked yet"
            description="Add your first problem with the 'Add Problem' button or track questions directly from DSA Sheets."
            action={<Button onClick={() => setShowAddModal(true)}><Plus size={17} /> Add Problem</Button>}
          />
        )}
      </section>

      {showAddModal && (
        <AddProblemModal
          onClose={() => setShowAddModal(false)}
          submitting={state.submitting}
          onSubmit={(formData, resetForm) =>
            state.handleAddProblem(formData, resetForm, () => setShowAddModal(false))
          }
        />
      )}
    </div>
  );
};

export default Problems;
