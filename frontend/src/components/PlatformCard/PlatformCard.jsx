import { ExternalLink, Trash2, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import PlatformMetrics from "./PlatformMetrics";

const PlatformCard = ({
  platformId, platform, name, username, solved = 0, easySolved = 0, mediumSolved = 0,
  hardSolved = 0, rating, maxRating, globalRank, countryRank, contestsParticipated = 0,
  stars = 0, streak = 0, details = {}, syncStatus, syncError, color = "#48BFE3",
  profileUrl, onDelete, onSync, isSyncing = false,
}) => (
  <div className="platform-card-rich">
    <div className="platform-card-header">
      <div className="platform-card-brand">
        <div
          className="platform-logo-badge"
          style={{ color, backgroundColor: `${color}20`, borderColor: `${color}40` }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <div className="platform-name-row">
            <h3 className="platform-title">{name}</h3>
            {syncStatus === "success" && (
              <span className="sync-badge success" title="Synced successfully">
                <CheckCircle2 size={12} /> Live
              </span>
            )}
            {syncStatus === "failed" && (
              <span className="sync-badge error" title={syncError || "Sync failed"}>
                <AlertCircle size={12} /> Sync Error
              </span>
            )}
          </div>
          <p className="platform-handle">{username ? `@${username}` : "Not connected"}</p>
        </div>
      </div>

      <div className="platform-actions">
        {onSync && (
          <button type="button" className="icon-button" onClick={onSync} disabled={isSyncing} title={`Sync ${name}`}>
            <RefreshCw size={15} className={isSyncing ? "spin-animation" : ""} />
          </button>
        )}
        {profileUrl && (
          <a href={profileUrl} target="_blank" rel="noreferrer" className="icon-button" title="Open profile">
            <ExternalLink size={16} />
          </a>
        )}
        {onDelete && platformId && (
          <button type="button" className="icon-button delete" onClick={() => onDelete(platformId, name)} title="Unlink">
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>

    {syncStatus === "failed" && syncError && (
      <div className="platform-sync-error">
        <div className="platform-sync-error-content">
          <AlertCircle size={13} style={{ flexShrink: 0 }} />
          <span>{syncError}</span>
        </div>
        {onSync && (
          <button type="button" className="sync-retry-btn" onClick={onSync} disabled={isSyncing}>
            {isSyncing ? "Retrying..." : "Retry"}
          </button>
        )}
      </div>
    )}

    <PlatformMetrics
      platform={platform}
      solved={solved}
      easySolved={easySolved}
      mediumSolved={mediumSolved}
      hardSolved={hardSolved}
      rating={rating}
      maxRating={maxRating}
      globalRank={globalRank}
      countryRank={countryRank}
      contestsParticipated={contestsParticipated}
      stars={stars}
      streak={streak}
      details={details}
    />
  </div>
);

export default PlatformCard;
