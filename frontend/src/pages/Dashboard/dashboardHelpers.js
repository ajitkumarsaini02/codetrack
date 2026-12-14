import { Code2, Trophy, Flame, Target } from "lucide-react";

export const platformColors = {
  leetcode: "#F59E0B",
  codeforces: "#60A5FA",
  codechef: "#8B5CF6",
  gfg: "#22A06B",
  github: "#9CA3AF",
};

export const platformDisplayNames = {
  leetcode: "LeetCode",
  codeforces: "Codeforces",
  codechef: "CodeChef",
  gfg: "GeeksforGeeks",
  github: "GitHub",
};

export const buildDashboardCards = (liveDashboard, livePlatforms, user) => {
  const summary = liveDashboard?.summary || {};
  const totalSolved = summary.totalSolved ?? 0;
  const trackedProblems = summary.trackedProblems ?? 0;
  const manuallySolved = summary.manuallySolved ?? 0;
  const curatedSheetSolved = summary.curatedSheetSolved ?? (manuallySolved > 0 ? manuallySolved : 0);
  const totalSheetProblems = summary.totalSheetProblems ?? 1447;
  const todaySolved = summary.todaySolved ?? 0;
  const dailyGoal = user?.settings?.dailyGoal || 2;
  const highestRating =
    liveDashboard?.platforms?.length > 0
      ? Math.max(0, ...liveDashboard.platforms.map((s) => Math.max(Number(s.rating || 0), Number(s.maxRating || 0))))
      : 0;

  return {
    curatedSheetSolved,
    totalSheetProblems,
    cards: [
      {
        id: 1,
        title: "Problems Solved",
        value: totalSolved > 0 ? totalSolved : manuallySolved,
        subtitle: liveDashboard && livePlatforms.length > 0 ? "Synced across linked profiles" : `${trackedProblems} personal problems tracked`,
        icon: Code2,
        color: "#09A1A1",
        badge: "All Platforms",
        className: "stat-card-hero",
      },
      {
        id: 2,
        title: "Contest Rating",
        value: highestRating > 0 ? highestRating : "—",
        subtitle: "Peak contest rating",
        icon: Trophy,
        color: "#D396A6",
        badge: highestRating > 0 ? "Peak" : null,
      },
      {
        id: 3,
        title: "DSA Sheet Solved",
        value: curatedSheetSolved,
        subtitle: `${totalSheetProblems.toLocaleString()} curated catalog`,
        icon: Flame,
        color: "#F6C992",
        progress: totalSheetProblems > 0 ? (curatedSheetSolved / totalSheetProblems) * 100 : 0,
        badge: totalSheetProblems > 0 ? `${Math.round((curatedSheetSolved / totalSheetProblems) * 100)}%` : null,
      },
      {
        id: 4,
        title: "Daily Goal",
        value: `${todaySolved} / ${dailyGoal}`,
        subtitle: todaySolved >= dailyGoal ? "Goal completed today! 🎉" : `${Math.max(0, dailyGoal - todaySolved)} problems left today`,
        icon: Target,
        color: "#5484A4",
        progress: dailyGoal > 0 ? (todaySolved / dailyGoal) * 100 : 0,
        badge: todaySolved >= dailyGoal ? "Done" : `${Math.round((todaySolved / Math.max(1, dailyGoal)) * 100)}%`,
      },
    ],
  };
};

export const buildWeekActivity = (activity) => {
  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const map = new Map();
  if (Array.isArray(activity)) {
    for (const a of activity) if (a.date) map.set(a.date, a.problemsSolved || 0);
  }
  return daysOfWeek.map((dayName, idx) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { day: dayName, solved: map.get(dateStr) || 0 };
  });
};
