import { ExternalLink } from "lucide-react";

const platformNames = {
  leetcode: "LeetCode",
  codeforces: "Codeforces",
  codechef: "CodeChef",
  gfg: "GeeksforGeeks",
  github: "GitHub",
};

const ConnectedAccountsList = ({ platforms, dashboard, githubProfile, githubUrl }) => (
  <section className="panel">
    <div className="panel-heading">
      <div>
        <h3>Connected Accounts</h3>
        <p>Links to your real-time coding profiles</p>
      </div>
    </div>

    <div className="account-list">
      {!githubProfile && (
        <a href={githubUrl} target="_blank" rel="noreferrer" className="account-link-item">
          <div className="account-link-left"><strong>GitHub</strong></div>
          <span className="account-link-cta">View profile <ExternalLink size={13} className="ext-icon" /></span>
        </a>
      )}

      {platforms.map((p) => {
        const stat = dashboard?.platforms?.find((s) => s.platform === p.platform);
        const label = platformNames[p.platform] || p.platform;
        const extra =
          p.platform === "github"
            ? stat ? `${stat.details?.public_repos ?? stat.totalSolved} repos • ${stat.details?.totalStars ?? stat.stars ?? 0} stars` : `@${p.username}`
            : stat ? `${stat.totalSolved} solved${stat.rating ? ` • Rating: ${stat.rating}` : ""}` : `@${p.username}`;

        return (
          <a key={p._id || p.platform} href={p.profileUrl} target="_blank" rel="noreferrer" className="account-link-item">
            <div className="account-link-left">
              <strong>{label}</strong>
              <span className="account-extra-info">({extra})</span>
            </div>
            <span className="account-link-cta">View profile <ExternalLink size={13} className="ext-icon" /></span>
          </a>
        );
      })}

      {platforms.length === 0 && (
        <p className="account-empty-text">
          No external platforms connected yet. Head to the Dashboard to link LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub.
        </p>
      )}
    </div>
  </section>
);

export default ConnectedAccountsList;
