import { useState, useEffect } from "react";
import { Trophy } from "lucide-react";
import Header from "../../components/Header";
import EmptyState from "../../components/EmptyState";
import { leaderboardApi } from "../../services/api";
import LeaderboardTable from "./LeaderboardTable";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchLeaderboard = async () => {
      try {
        const res = await leaderboardApi.getLeaderboard();
        if (active && res?.success && Array.isArray(res.data?.entries)) {
          setUsers(
            res.data.entries.map((entry) => ({
              rank: entry.rank,
              name: entry.user?.name || entry.user?.username || "Anonymous",
              solved: entry.totalSolved || 0,
              rating: entry.rating || 0,
            })),
          );
        } else if (active) {
          setUsers([]);
        }
      } catch (err) {
        console.warn("Live leaderboard fetch error:", err.message);
        if (active) setUsers([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchLeaderboard();
    return () => { active = false; };
  }, []);

  return (
    <div className="page">
      <Header title="Leaderboard" subtitle="Compare coding progress with other developers." />
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3><Trophy size={20} /> Top Coders</h3>
            <p>Live rankings from registered developers</p>
          </div>
        </div>
        {loading ? (
          <div className="loading-state"><p>Loading rankings...</p></div>
        ) : users.length === 0 ? (
          <EmptyState
            title="No competitors on leaderboard yet"
            description="Be the first to register an account, link your coding platforms, and climb the leaderboard!"
          />
        ) : (
          <LeaderboardTable users={users} />
        )}
      </section>
      <p className="page-note">Rankings dynamically update when developers register and sync their platforms.</p>
    </div>
  );
};

export default Leaderboard;
