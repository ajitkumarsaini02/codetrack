import { useState, useEffect } from "react";
import { Code2, Trophy, Flame } from "lucide-react";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../hooks/useAuth";
import { dashboardApi, platformApi } from "../../services/api";
import ConnectedAccountsList from "./ConnectedAccountsList";

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [platforms, setPlatforms] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    Promise.all([
      dashboardApi.getDashboard().catch(() => null),
      platformApi.getPlatforms().catch(() => null),
    ]).then(([dashRes, platRes]) => {
      if (active) {
        if (dashRes?.success) setDashboard(dashRes.data);
        if (platRes?.success) setPlatforms(platRes.data || []);
      }
    });
    return () => { active = false; };
  }, [isAuthenticated]);

  const displayName = user?.name || "CodeTrack Developer";
  const username = user?.username ? `@${user.username}` : "@developer";
  const bio = user?.bio || "Building consistency, one problem at a time.";
  const avatarLetter = (displayName || "C").charAt(0).toUpperCase();
  const githubProfile = platforms.find((p) => p.platform === "github");
  const githubUsername = user?.github || githubProfile?.username;
  const githubUrl = githubUsername ? `https://github.com/${githubUsername}` : "https://github.com";
  const totalSolved = dashboard?.summary?.totalSolved ?? 0;
  const peakRating = dashboard?.platforms?.length > 0
    ? Math.max(0, ...dashboard.platforms.map((s) => Math.max(Number(s.rating || 0), Number(s.maxRating || 0))))
    : 0;

  return (
    <div className="page">
      <Header title="My Profile" subtitle="Your developer profile and coding achievements." />
      <section className="panel profile-card">
        <div className="profile-avatar">{avatarLetter}</div>
        <div className="profile-details">
          <h2>{displayName}</h2>
          <p className="profile-username">{username}</p>
          <p className="profile-bio">{bio}</p>
        </div>
        <a className="button button-secondary profile-action-btn" href={githubUrl} target="_blank" rel="noreferrer">
          GitHub Profile
        </a>
      </section>

      <section className="stats-grid">
        <StatCard title="Problems Solved" value={totalSolved} subtitle="Across practice sessions & platforms" icon={Code2} color="#48BFE3" />
        <StatCard title="Contest Rating" value={peakRating > 0 ? peakRating : "—"} subtitle="Peak rating" icon={Trophy} color="#6930C3" />
        <StatCard title="Current Streak" value={`${dashboard?.activity?.length ? Math.min(dashboard.activity.length, 7) : 0} Days`} subtitle="Consistency count" icon={Flame} color="#64DFDF" />
      </section>

      <ConnectedAccountsList platforms={platforms} dashboard={dashboard} githubProfile={githubProfile} githubUrl={githubUrl} />
    </div>
  );
};

export default Profile;
