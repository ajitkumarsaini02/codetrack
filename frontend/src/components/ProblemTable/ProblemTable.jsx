import ProblemTableRow from "./ProblemTableRow";

const ProblemTable = ({ problems = [], onStatusChange, onDelete }) => (
  <div className="table-container">
    <table className="problem-table">
      <thead>
        <tr>
          <th style={{ minWidth: 260 }}>Problem</th>
          <th style={{ width: 130 }}>Platform</th>
          <th style={{ width: 220 }}>Topic</th>
          <th style={{ width: 110 }}>Difficulty</th>
          <th style={{ width: 130 }}>Status</th>
          {onDelete && <th style={{ width: 60, textAlign: "center" }}>Action</th>}
        </tr>
      </thead>
      <tbody>
        {problems.map((problem) => (
          <ProblemTableRow
            key={problem._id || problem.id}
            problem={problem}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
        {problems.length === 0 && (
          <tr>
            <td colSpan={onDelete ? 6 : 5} className="table-empty-cell">
              No problems found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default ProblemTable;
