import { Trophy, Flame, Star, GitFork } from "lucide-react";

const PlatformMetrics = ({
  platform, solved, easySolved, mediumSolved, hardSolved, rating, maxRating,
  globalRank, countryRank, contestsParticipated, stars, streak, details,
}) => {
  const hasDifficultyBreakdown =
    platform !== "github" && (easySolved > 0 || mediumSolved > 0 || hardSolved > 0);

  return (
    <>
      {platform === "github" ? (
        <div className="platform-metrics-grid">
          <div className="platform-metric">
            <span className="metric-label">Repositories</span>
            <strong className="metric-value">{details?.public_repos ?? solved}</strong>
            <span className="metric-sub">Public</span>
          </div>
          <div className="platform-metric">
            <span className="metric-label">Stars</span>
            <strong className="metric-value stars-highlight">
              <Star size={13} fill="#F59E0B" color="#F59E0B" /> {details?.totalStars ?? stars ?? rating ?? 0}
            </strong>
            <span className="metric-sub">Earned</span>
          </div>
          <div className="platform-metric">
            <span className="metric-label">Followers</span>
            <strong className="metric-value rank-highlight">{details?.followers ?? globalRank ?? 0}</strong>
            <span className="metric-sub">{details?.following ?? 0} Following</span>
          </div>
        </div>
      ) : (
        <div className="platform-metrics-grid">
          <div className="platform-metric">
            <span className="metric-label">Solved</span>
            <strong className="metric-value">{solved}</strong>
            <span className="metric-sub">Questions</span>
          </div>
          {rating != null && rating > 0 && (
            <div className="platform-metric">
              <span className="metric-label">Rating</span>
              <strong className="metric-value rating-highlight">{rating}</strong>
              <span className="metric-sub">{maxRating && maxRating > rating ? `Peak: ${maxRating}` : "Current"}</span>
            </div>
          )}
          {stars > 0 && (
            <div className="platform-metric">
              <span className="metric-label">Stars</span>
              <strong className="metric-value stars-highlight">
                <Star size={13} fill="#F59E0B" color="#F59E0B" /> {stars}★
              </strong>
              <span className="metric-sub">CodeChef</span>
            </div>
          )}
          {globalRank != null && globalRank > 0 && (
            <div className="platform-metric">
              <span className="metric-label">Global Rank</span>
              <strong className="metric-value rank-highlight">#{globalRank.toLocaleString()}</strong>
              <span className="metric-sub">{countryRank ? `Country: #${countryRank.toLocaleString()}` : "Worldwide"}</span>
            </div>
          )}
        </div>
      )}

      {hasDifficultyBreakdown && (
        <div className="difficulty-breakdown-row">
          <span className="diff-pill easy">Easy: <strong>{easySolved}</strong></span>
          <span className="diff-pill medium">Med: <strong>{mediumSolved}</strong></span>
          <span className="diff-pill hard">Hard: <strong>{hardSolved}</strong></span>
        </div>
      )}

      <div className="platform-chips-row">
        {platform === "github" && details?.totalForks > 0 && (
          <span className="platform-chip contest"><GitFork size={12} /> {details.totalForks} forks</span>
        )}
        {platform === "github" && details?.bio && (
          <span className="platform-chip bio" title={details.bio}>
            {details.bio.length > 45 ? `${details.bio.slice(0, 45)}...` : details.bio}
          </span>
        )}
        {contestsParticipated > 0 && (
          <span className="platform-chip contest"><Trophy size={12} /> {contestsParticipated} contests</span>
        )}
        {streak > 0 && (
          <span className="platform-chip streak"><Flame size={12} /> {streak} day streak</span>
        )}
      </div>
    </>
  );
};

export default PlatformMetrics;
