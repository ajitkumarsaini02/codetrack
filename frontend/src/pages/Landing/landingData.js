import { Layers, RefreshCw, Target, BarChart3, Compass, ShieldCheck } from "lucide-react";

export const landingPlatforms = [
  {
    id: "leetcode",
    name: "LeetCode",
    color: "#F59E0B",
    bgSubtle: "rgba(245, 158, 11, 0.12)",
    tagline: "DSA & Interview Prep",
    description: "Sync Easy, Medium, and Hard problem counts, active streak, and contest rating badges automatically.",
    features: ["Easy / Medium / Hard split", "Contest Rating & Badges", "Topic tag mastery"],
  },
  {
    id: "codeforces",
    name: "Codeforces",
    color: "#60A5FA",
    bgSubtle: "rgba(96, 165, 250, 0.12)",
    tagline: "Competitive Programming",
    description: "Track your live contest rating, division rank title (Candidate Master, Specialist), and contest performance.",
    features: ["Live Elo Contest Rating", "Official Rank Tier", "Division contest history"],
  },
  {
    id: "codechef",
    name: "CodeChef",
    color: "#8B5CF6",
    bgSubtle: "rgba(139, 92, 246, 0.12)",
    tagline: "Contest Ladders",
    description: "Monitor Star tiers (1★ to 7★), global rank, and Starters / Cook-Off contest points in real time.",
    features: ["Star Rating (1★–7★)", "Global & Country Ranks", "Contest division ratings"],
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    color: "#22A06B",
    bgSubtle: "rgba(34, 160, 107, 0.12)",
    tagline: "Foundations & Practice",
    description: "Aggregate your solved problem scores, institute leaderboard standing, and POTD consistency.",
    features: ["Overall Coding Score", "Institute Rank", "Practice track completion"],
  },
];

export const landingFeatures = [
  { icon: Layers, title: "1,440+ Curated DSA Sheets", description: "Structured sequential roadmaps covering 115 topics with LeetCode (947 questions) and Codeforces (500 ladder questions)." },
  { icon: RefreshCw, title: "1-Click Background Sync", description: "Enter your public handles once. CodeTrack fetches all your solved questions and contest ratings with zero passwords." },
  { icon: Target, title: "Daily Goals & Streaks", description: "Set personalized daily targets, build consistency, and watch your activity heatmap light up week after week." },
  { icon: BarChart3, title: "Contest Rating Analytics", description: "Visualize rating progressions over time with integrated line graphs and track your peak competitive milestones." },
  { icon: Compass, title: "Spaced Repetition & Notes", description: "Flag difficult questions for automatic revision reminders before your upcoming technical interviews." },
  { icon: ShieldCheck, title: "100% Free & Privacy-First", description: "Open-source developer tool. We never ask for platform passwords or credentials. Only your public username is needed." },
];

export const landingFaqs = [
  { q: "Is CodeTrack completely free to use?", a: "Yes! CodeTrack is 100% free and open-source for developers. There are no paywalls, hidden subscriptions, or premium locks." },
  { q: "Do I need to share my platform passwords?", a: "Never! CodeTrack only asks for your public platform usernames (e.g., your LeetCode handle). We fetch your verified stats via public APIs without ever touching your credentials." },
  { q: "Can I practice curated DSA sheets as a guest?", a: "Absolutely. You can open our DSA Sheets and check off solved questions right away. Your progress is saved in your browser localStorage, and you can sign in anytime to sync to the cloud." },
  { q: "Which platforms are currently supported for synchronization?", a: "CodeTrack currently synchronizes verified profiles from LeetCode, Codeforces, CodeChef, and GeeksforGeeks, with GitHub activity tracking coming soon." },
  { q: "How are the DSA Mastery Sheets curated?", a: "Our LeetCode sheet contains 947 top interview questions spanning 22 phases and 115 sequential topics (10 questions per topic baseline). The Codeforces sheet features 500 problems categorized by rating ladders (★ 800 to 2600)." },
];
