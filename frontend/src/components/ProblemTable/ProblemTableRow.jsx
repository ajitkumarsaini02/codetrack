import { ExternalLink, Trash2 } from "lucide-react";

const platformLabels = {
  leetcode: "LeetCode",
  codeforces: "Codeforces",
  codechef: "CodeChef",
  gfg: "GeeksforGeeks",
  github: "GitHub",
};

const ProblemTableRow = ({ problem, onStatusChange, onDelete }) => {
  const problemId = problem._id || problem.id;
  const topicDisplay = Array.isArray(problem.topics)
    ? problem.topics.join(", ") || "General"
    : problem.topic || "General";
  const problemUrl = problem.problemUrl || problem.url;
  const normalizedStatus = problem.status
    ? problem.status.charAt(0).toUpperCase() + problem.status.slice(1).toLowerCase()
    : "Todo";
  const difficultyClass = problem.difficulty ? problem.difficulty.toLowerCase() : "easy";
  const platformKey = (problem.platform || "other").toLowerCase();

  return (
    <tr>
      <td className="problem-title">
        {problemUrl ? (
          <a href={problemUrl} target="_blank" rel="noreferrer" className="problem-link">
            <span>{problem.title}</span>
            <ExternalLink size={13} className="ext-icon" />
          </a>
        ) : (
          <span>{problem.title}</span>
        )}
      </td>
      <td>
        <span className={`table-platform-pill ${platformKey}`}>
          {platformLabels[platformKey] || problem.platform}
        </span>
      </td>
      <td className="problem-topic-text">{topicDisplay}</td>
      <td>
        <span className={`difficulty-badge ${difficultyClass}`}>{problem.difficulty}</span>
      </td>
      <td>
        <select
          className="status-select"
          value={normalizedStatus}
          onChange={(e) => onStatusChange?.(problemId, e.target.value)}
          aria-label={`Status for ${problem.title}`}
        >
          <option value="Todo">Todo</option>
          <option value="Attempted">Attempted</option>
          <option value="Solved">Solved</option>
        </select>
      </td>
      {onDelete && (
        <td style={{ textAlign: "center" }}>
          <button
            type="button"
            className="table-delete-btn"
            onClick={() => onDelete(problemId)}
            title="Delete problem"
          >
            <Trash2 size={15} />
          </button>
        </td>
      )}
    </tr>
  );
};

export default ProblemTableRow;
