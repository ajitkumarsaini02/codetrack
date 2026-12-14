import { Link } from "react-router-dom";
import { RefreshCw, Plus, LogIn } from "lucide-react";
import EmptyState from "../../components/EmptyState";
import PlatformCard from "../../components/PlatformCard";
import Button from "../../components/Button";

const ConnectedPlatformsPanel = ({
  isAuthenticated,
  displayPlatforms,
  syncing,
  onSync,
  onOpenLink,
}) => (
  <section className="panel">
    <div className="panel-heading">
      <div>
        <h3>Connected Platforms</h3>
        <p>Your coding profiles at a glance</p>
      </div>
      {isAuthenticated && (
        <div className="panel-heading-actions">
          <Button variant="secondary" onClick={onSync} disabled={syncing}>
            <RefreshCw size={15} className={syncing ? "animate-spin" : ""} />
            {syncing ? "Syncing..." : "Sync Now"}
          </Button>
          <Button onClick={onOpenLink}><Plus size={15} /> Link Platform</Button>
        </div>
      )}
    </div>

    {displayPlatforms.length > 0 ? (
      <div className="platform-grid">
        {displayPlatforms.map((platform) => (
          <PlatformCard key={platform.id} {...platform} />
        ))}
      </div>
    ) : (
      <EmptyState
        title="No platforms connected yet"
        description="Connect your LeetCode or Codeforces account to track live ratings and problems solved."
        action={
          isAuthenticated ? (
            <Button onClick={onOpenLink}><Plus size={15} /> Link Platform</Button>
          ) : (
            <Link to="/login" className="button button-primary"><LogIn size={15} /> Sign In to Link</Link>
          )
        }
      />
    )}
  </section>
);

export default ConnectedPlatformsPanel;
