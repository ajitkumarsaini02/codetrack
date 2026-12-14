export const fallbackSheets = [
  {
    id: "leetcode",
    name: "LeetCode DSA Mastery Sheet",
    tagline: "947 Curated Problems • 22 Phases • 115 Topics",
    platform: "leetcode",
    iconColor: "#F59E0B",
    description:
      "Comprehensive DSA roadmap covering all 115 sequential topics, with 10 questions per topic baseline and all unique problems.",
    totalProblems: 947,
    phaseCount: 22,
    solvedCount: 0,
    progressPercentage: 0,
  },
  {
    id: "codeforces",
    name: "Codeforces DSA Mastery Sheet",
    tagline: "500 Curated Problems • Strict Sequential Order",
    platform: "codeforces",
    iconColor: "#60A5FA",
    description: "Topic-wise Codeforces problems with difficulty ratings (★ 800–2600).",
    totalProblems: 500,
    phaseCount: 22,
    solvedCount: 0,
    progressPercentage: 0,
  },
];

export const GUEST_STORAGE_KEY = "codetrack_guest_solved_sheet";

export const getGuestSolvedMap = () => {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const saveGuestProblem = (platform, title, status) => {
  try {
    const map = getGuestSolvedMap();
    const key = `${(platform || "leetcode").toLowerCase()}:${title.toLowerCase().trim()}`;
    if (status === "solved") map[key] = true;
    else delete map[key];
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(map));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
};

export const overlayGuestProgress = (sheetData, selectedSheetId) => {
  const guestMap = getGuestSolvedMap();
  const currentPlat = (sheetData.platform || selectedSheetId).toLowerCase();
  let totalGuestSolved = 0;

  const updatedPhases = sheetData.phases.map((phase) => {
    let phaseSolved = 0;
    const updatedTopics = phase.topics.map((topic) => {
      let topicSolved = 0;
      const updatedProblems = topic.problems.map((p) => {
        const isSolved = Boolean(guestMap[`${currentPlat}:${p.title.toLowerCase().trim()}`]);
        if (isSolved) topicSolved++;
        return { ...p, status: isSolved ? "solved" : "todo", isSolved };
      });
      phaseSolved += topicSolved;
      return {
        ...topic,
        problems: updatedProblems,
        solvedCount: topicSolved,
        percentage: topic.totalCount > 0 ? Math.round((topicSolved / topic.totalCount) * 100) : 0,
      };
    });
    totalGuestSolved += phaseSolved;
    return {
      ...phase,
      topics: updatedTopics,
      solvedCount: phaseSolved,
      percentage: phase.totalCount > 0 ? Math.round((phaseSolved / phase.totalCount) * 100) : 0,
    };
  });

  return {
    ...sheetData,
    phases: updatedPhases,
    solvedProblems: totalGuestSolved,
    percentage: sheetData.totalProblems > 0 ? Math.round((totalGuestSolved / sheetData.totalProblems) * 100) : 0,
  };
};
