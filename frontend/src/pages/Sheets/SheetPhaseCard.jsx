import { ChevronDown, ChevronUp } from "lucide-react";
import SheetTopicBlock from "./SheetTopicBlock";

const SheetPhaseCard = ({
  phase,
  isExpanded,
  expandedTopics,
  hasFilter,
  filterFn,
  onTogglePhase,
  onToggleTopic,
  onToggleSolved,
}) => (
  <div className="phase-card">
    <div className="phase-header" onClick={() => onTogglePhase(phase.phaseId)}>
      <div className="phase-title-group">
        <span className="phase-badge">Phase {phase.phaseId}</span>
        <h3>{phase.phaseName}</h3>
      </div>
      <div className="phase-header-actions">
        <span className="phase-progress-pill">
          {phase.solvedCount || 0} / {phase.totalCount || 0} Solved ({phase.percentage || 0}%)
        </span>
        <button className="phase-chevron-btn" aria-label="Toggle Phase">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>
    </div>

    {isExpanded && (
      <div className="phase-body">
        {phase.topics.map((topic) => {
          const visibleProblems = topic.problems.filter(filterFn);
          if (visibleProblems.length === 0 && hasFilter) return null;
          const topicKey = `${phase.phaseId}_${topic.topicId}`;
          const isTopicExpanded = hasFilter ? expandedTopics[topicKey] !== false : Boolean(expandedTopics[topicKey]);
          return (
            <SheetTopicBlock
              key={topic.topicId}
              phaseId={phase.phaseId}
              topic={topic}
              visibleProblems={visibleProblems}
              isTopicExpanded={isTopicExpanded}
              onToggleTopic={onToggleTopic}
              onToggleSolved={onToggleSolved}
            />
          );
        })}
      </div>
    )}
  </div>
);

export default SheetPhaseCard;
