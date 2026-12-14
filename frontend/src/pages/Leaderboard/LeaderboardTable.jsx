import { Medal } from "lucide-react";

const getRankBadge = (rank) => {
  if (rank === 1) return <span className="rank-badge gold" title="1st Place"><Medal size={17} /> 1</span>;
  if (rank === 2) return <span className="rank-badge silver" title="2nd Place"><Medal size={17} /> 2</span>;
  if (rank === 3) return <span className="rank-badge bronze" title="3rd Place"><Medal size={17} /> 3</span>;
  return <span className="rank-number">#{rank}</span>;
};

const LeaderboardTable = ({ users }) => (
  <div className="table-container">
    <table className="problem-table leaderboard-table">
      <thead>
        <tr>
          <th style={{ width: 90 }}>Rank</th>
          <th>Developer</th>
          <th style={{ width: 180 }}>Problems Solved</th>
          <th style={{ width: 140 }}>Rating</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.rank} className={user.rank <= 3 ? `top-rank-${user.rank}` : ""}>
            <td className="rank-cell">{getRankBadge(user.rank)}</td>
            <td className="developer-name-cell">{user.name}</td>
            <td className="solved-cell"><strong>{user.solved}</strong></td>
            <td className="rating-cell">{user.rating || "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default LeaderboardTable;
