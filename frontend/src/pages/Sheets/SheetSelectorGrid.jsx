const SheetSelectorGrid = ({ sheetsList, selectedSheetId, currentSheet, onSelect }) => (
  <section className="sheets-selector-grid">
    {sheetsList.map((s) => {
      const isSelected = s.id === selectedSheetId;
      const platClass = (s.platform || "").toLowerCase();
      const displaySolved = isSelected && currentSheet ? currentSheet.solvedProblems || 0 : s.solvedCount || 0;
      const displayTotal = isSelected && currentSheet ? currentSheet.totalProblems || s.totalProblems : s.totalProblems;
      const pct = displayTotal > 0 ? Math.round((displaySolved / displayTotal) * 100) : 0;

      return (
        <div
          key={s.id}
          className={`sheet-card ${platClass} ${isSelected ? "active" : ""}`}
          onClick={() => onSelect(s.id)}
          role="button"
          tabIndex={0}
          aria-pressed={isSelected}
        >
          <div className="sheet-card-top">
            <span className={`sheet-platform-pill ${platClass}`}>{s.platform.toUpperCase()}</span>
            <span className="sheet-phase-badge">{s.phaseCount} Phases</span>
          </div>
          <div className="sheet-card-body">
            <h3 className="sheet-card-title">{s.name}</h3>
            <p className="sheet-tagline">{s.tagline}</p>
          </div>
          <div className="sheet-card-footer">
            <div className="sheet-meta-group">
              <div className="sheet-meta-item">
                <span className="sheet-meta-label">Curated</span>
                <strong className="sheet-meta-value">{displayTotal}</strong>
              </div>
              <div className="sheet-meta-divider" />
              <div className="sheet-meta-item">
                <span className="sheet-meta-label">Completed</span>
                <strong className="sheet-meta-value solved">{displaySolved}</strong>
              </div>
            </div>
            <div className="sheet-progress-pill"><span>{pct}%</span></div>
          </div>
          <div className="sheet-card-mini-track">
            <div className="sheet-card-mini-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      );
    })}
  </section>
);

export default SheetSelectorGrid;
