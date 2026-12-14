import { Link } from "react-router-dom";
import ProgressBar from "../../components/ProgressBar";

const DsaProgressPanel = ({ difficulty, curatedSheetSolved, totalSheetProblems }) => {
  const easyCount = difficulty?.easy ?? 0;
  const mediumCount = difficulty?.medium ?? 0;
  const hardCount = difficulty?.hard ?? 0;
  const easyTarget = Math.max(850, Math.ceil((easyCount + 10) / 100) * 100);
  const mediumTarget = Math.max(1750, Math.ceil((mediumCount + 10) / 100) * 100);
  const hardTarget = Math.max(750, Math.ceil((hardCount + 10) / 100) * 100);
  const totalSolved = easyCount + mediumCount + hardCount;
  const totalTarget = easyTarget + mediumTarget + hardTarget;
  const overallPct = totalTarget > 0 ? ((totalSolved / totalTarget) * 100).toFixed(1) : "0.0";
  const sheetPct = totalSheetProblems > 0 ? Math.round((curatedSheetSolved / totalSheetProblems) * 100) : 0;

  return (
    <div className="panel">
      <div className="panel-heading">
        <div className="dsa-progress-header">
          <div>
            <h3>DSA Difficulty Distribution</h3>
            <p>{totalSolved.toLocaleString()} solved across Easy, Medium &amp; Hard ({overallPct}% of benchmark)</p>
          </div>
          <div className="dsa-total-badge">
            <span className="badge-highlight">{totalSolved}</span>
            <span className="badge-sub">Categorized</span>
          </div>
        </div>
      </div>

      <div className="progress-list">
        <ProgressBar label="Easy Problems" value={easyCount} max={easyTarget} color="#09A1A1" />
        <ProgressBar label="Medium Problems" value={mediumCount} max={mediumTarget} color="#F6C992" />
        <ProgressBar label="Hard Problems" value={hardCount} max={hardTarget} color="#D396A6" />
      </div>

      <div className="dsa-sheet-tracker-footer">
        <div className="dsa-sheet-info">
          <span className="sheet-tracker-label">Curated DSA Sheets Practice</span>
          <strong className="sheet-tracker-count">
            {curatedSheetSolved} / {totalSheetProblems.toLocaleString()} completed ({sheetPct}%)
          </strong>
        </div>
        <Link to="/sheets" className="button button-secondary sheet-practice-btn">Practice Sheets →</Link>
      </div>
    </div>
  );
};

export default DsaProgressPanel;
