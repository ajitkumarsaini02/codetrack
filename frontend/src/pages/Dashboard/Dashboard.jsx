import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import ActivityChart from "../../components/ActivityChart";
import { useAuth } from "../../hooks/useAuth";
import { platformColors, platformDisplayNames, buildDashboardCards, buildWeekActivity } from "./dashboardHelpers";
import { useDashboardData } from "./useDashboardData";
import DsaProgressPanel from "./DsaProgressPanel";
import ConnectedPlatformsPanel from "./ConnectedPlatformsPanel";
import LinkPlatformModal from "./LinkPlatformModal";

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();
  const [showLinkModal, setShowLinkModal] = useState(false);
  const {
    syncing, syncingPlatform, syncMessage, flashMsg,
    liveDashboard, livePlatforms, reloadDashboard,
    handleSync, handleSyncPlatform, handleDeletePlatform,
  } = useDashboardData(isAuthenticated);

  const { cards, curatedSheetSolved, totalSheetProblems } = buildDashboardCards(liveDashboard, livePlatforms, user);
  const activityData = buildWeekActivity(liveDashboard?.activity);

  const displayPlatforms = livePlatforms.map((p, idx) => {
    const s = liveDashboard?.platforms?.find((item) => item.platform === p.platform);
    return {
      id: p._id || idx, platformId: p._id, platform: p.platform,
      name: platformDisplayNames[p.platform] || p.platform, username: p.username,
      solved: s?.totalSolved || 0, easySolved: s?.easySolved || 0, mediumSolved: s?.mediumSolved || 0, hardSolved: s?.hardSolved || 0,
      rating: s?.rating || null, maxRating: s?.maxRating || null, globalRank: s?.globalRank || null, countryRank: s?.countryRank || null,
      contestsParticipated: s?.contestsParticipated || 0, stars: s?.stars || 0, streak: s?.streak || 0,
      badges: s?.badges || [], certifications: s?.certifications || 0, details: s?.details || {},
      syncStatus: p.syncStatus, syncError: p.syncError, color: platformColors[p.platform] || "#7C5CFC",
      profileUrl: p.profileUrl, onDelete: handleDeletePlatform,
      isSyncing: syncingPlatform === p.platform, onSync: () => handleSyncPlatform(p.platform),
    };
  });

  return (
    <div className="page">
      <Header
        title={isAuthenticated && user?.name ? `Welcome back, ${user.name}` : "Dashboard Overview"}
        subtitle="Track your coding journey and real-time DSA progress."
      />
      {!isAuthenticated && (
        <div className="guest-banner">
          <span>You are viewing in guest mode.</span>
          <Link to="/login" className="guest-banner-link">Sign in to sync your live platform stats →</Link>
        </div>
      )}
      {syncMessage && <div className="form-alert success"><CheckCircle2 size={16} /><span>{syncMessage}</span></div>}

      <section className="stats-grid">{cards.map((stat) => <StatCard key={stat.id} {...stat} />)}</section>
      <section className="dashboard-grid">
        <ActivityChart data={activityData} />
        <DsaProgressPanel difficulty={liveDashboard?.difficulty} curatedSheetSolved={curatedSheetSolved} totalSheetProblems={totalSheetProblems} />
      </section>
      <ConnectedPlatformsPanel
        isAuthenticated={isAuthenticated} displayPlatforms={displayPlatforms}
        syncing={syncing} onSync={handleSync} onOpenLink={() => setShowLinkModal(true)}
      />
      {showLinkModal && (
        <LinkPlatformModal
          onClose={() => setShowLinkModal(false)}
          onLinked={async () => { await reloadDashboard(); flashMsg("Platform linked successfully!"); }}
        />
      )}
    </div>
  );
};

export default Dashboard;
