const SheetOverviewPanel = ({ currentSheet }) => (
  <section className="panel sheet-overview-panel">
    <div className="sheet-overview-main">
      <div className="sheet-overview-info">
        <div className="sheet-overview-title-row">
          <h2>{currentSheet.name}</h2>
          <span className={`platform-tag ${(currentSheet.platform || "").toLowerCase()}`}>
            {currentSheet.platform}
          </span>
          <span className="roadmap-status-badge">
            {currentSheet.percentage >= 100 ? "Completed 🎉" : "In Progress"}
          </span>
        </div>
        <p className="sheet-overview-desc">{currentSheet.description}</p>
      </div>

      <div className="sheet-overview-kpis">
        <div className="overview-kpi">
          <span className="kpi-label">Solved</span>
          <strong className="kpi-value solved">{currentSheet.solvedProblems || 0}</strong>
          <span className="kpi-sub">problems</span>
        </div>
        <div className="overview-kpi">
          <span className="kpi-label">Remaining</span>
          <strong className="kpi-value remaining">
            {Math.max(0, (currentSheet.totalProblems || 0) - (currentSheet.solvedProblems || 0))}
          </strong>
          <span className="kpi-sub">left</span>
        </div>
        <div className="overview-kpi">
          <span className="kpi-label">Progress</span>
          <strong className="kpi-value percentage">{currentSheet.percentage || 0}%</strong>
          <span className="kpi-sub">{currentSheet.phases?.length || 22} phases</span>
        </div>
      </div>
    </div>

    <div className="sheet-progress-bar-container">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${currentSheet.percentage || 0}%` }} />
      </div>
    </div>
  </section>
);

export default SheetOverviewPanel;
