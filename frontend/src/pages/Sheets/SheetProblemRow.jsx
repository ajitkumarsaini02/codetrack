import { ExternalLink, Circle, Check } from "lucide-react";

const SheetProblemRow = ({ problem, topicName, onToggle }) => {
  const isSolved = problem.status === "solved";
  const diffClass = (problem.difficulty || "Easy").toLowerCase();
  const ratingVal =
    problem.rating ||
    (typeof problem.difficulty === "string" && problem.difficulty.startsWith("★")
      ? problem.difficulty.replace("★", "").trim()
      : null);
  const isRatingDuplicate =
    Boolean(ratingVal) &&
    typeof problem.difficulty === "string" &&
    (problem.difficulty.includes("★") || problem.difficulty.trim() === String(ratingVal));

  return (
    <div className={`sheet-problem-row ${isSolved ? "is-solved" : ""}`}>
      <button
        type="button"
        className={`sheet-check-btn ${isSolved ? "checked" : ""}`}
        onClick={() => onToggle(problem, topicName)}
        title={isSolved ? "Mark as Unsolved" : "Mark as Solved"}
      >
        {isSolved ? <Check size={16} strokeWidth={3} /> : <Circle size={16} />}
      </button>

      <div className="sheet-problem-title-cell">
        <span className="sheet-problem-id">
          {String(problem.id).startsWith("#") || String(problem.id).startsWith("CF") ? problem.id : `#${problem.id}`}
        </span>
        <a href={problem.url} target="_blank" rel="noreferrer" className="sheet-problem-link">
          <span>{problem.title}</span>
          <ExternalLink size={12} className="ext-icon" />
        </a>
      </div>

      <div className="sheet-problem-badges">
        {ratingVal && <span className="codeforces-rating-badge">★ {ratingVal}</span>}
        {problem.difficulty && !isRatingDuplicate && (
          <span className={`difficulty-badge ${diffClass}`}>{problem.difficulty}</span>
        )}
        <button
          type="button"
          className={`sheet-status-pill ${isSolved ? "solved" : "todo"}`}
          onClick={() => onToggle(problem, topicName)}
          title={isSolved ? "Click to mark as Unsolved" : "Click to mark as Solved"}
        >
          {isSolved ? "Solved" : "Todo"}
        </button>
      </div>
    </div>
  );
};

export default SheetProblemRow;
