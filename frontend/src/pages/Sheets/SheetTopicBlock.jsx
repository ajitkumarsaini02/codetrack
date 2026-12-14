import { ChevronDown, ChevronUp } from "lucide-react";
import SheetProblemRow from "./SheetProblemRow";

const SheetTopicBlock = ({
  phaseId,
  topic,
  visibleProblems,
  isTopicExpanded,
  onToggleTopic,
  onToggleSolved,
}) => {
  const topicSolved = topic.solvedCount || 0;
  const topicTotal = topic.totalCount || topic.problems?.length || 0;
  const topicPct =
    topic.percentage != null ? topic.percentage : topicTotal > 0 ? Math.round((topicSolved / topicTotal) * 100) : 0;

  return (
    <div className={`sheet-topic-block ${isTopicExpanded ? "is-expanded" : "is-collapsed"}`}>
      <div
        className="topic-header"
        onClick={() => onToggleTopic(phaseId, topic.topicId)}
        role="button"
        tabIndex={0}
        aria-expanded={isTopicExpanded}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleTopic(phaseId, topic.topicId);
          }
        }}
      >
        <div className="topic-title-group">
          <h4>{topic.topicId}. {topic.topicName}</h4>
        </div>

        <div className="topic-header-actions">
          <span className="topic-progress-pill">{topicSolved} / {topicTotal} Completed</span>
          <div className="topic-mini-track" title={`${topicPct}% Completed`}>
            <div className="topic-mini-fill" style={{ width: `${topicPct}%` }} />
          </div>
          <button
            type="button"
            className="topic-chevron-btn"
            aria-label={isTopicExpanded ? "Collapse Topic" : "Expand Topic"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleTopic(phaseId, topic.topicId);
            }}
          >
            {isTopicExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {isTopicExpanded && (
        <div className="sheet-topic-body">
          <div className="sheet-problems-list">
            {visibleProblems.map((problem) => (
              <SheetProblemRow
                key={problem.title}
                problem={problem}
                topicName={topic.topicName}
                onToggle={onToggleSolved}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SheetTopicBlock;
