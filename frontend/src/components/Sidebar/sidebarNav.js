import { LayoutDashboard, Code2, Layers, Trophy, UserRound, Settings } from "lucide-react";

export const mainNav = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "DSA Sheets", path: "/sheets", icon: Layers },
  { name: "Problems", path: "/problems", icon: Code2 },
  { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
];

export const secondaryNav = [
  { name: "Profile", path: "/profile", icon: UserRound },
  { name: "Settings", path: "/settings", icon: Settings },
];
