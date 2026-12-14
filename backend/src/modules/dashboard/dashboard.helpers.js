const { sheets } = require("../../data/sheetsData");

const aggregateDifficulty = (stats) =>
  stats.reduce(
    (res, item) => {
      res.easy += item.easySolved || 0;
      res.medium += item.mediumSolved || 0;
      res.hard += item.hardSolved || 0;
      return res;
    },
    { easy: 0, medium: 0, hard: 0 },
  );

const buildManualDiff = (manualSolvedByDiff) => {
  const manualDiff = { easy: 0, medium: 0, hard: 0 };
  for (const item of manualSolvedByDiff) {
    if (item._id && manualDiff[item._id] !== undefined) {
      manualDiff[item._id] = item.count;
    }
  }
  return manualDiff;
};

const computeCuratedSheetStats = (solvedUserProblems) => {
  const solvedByPlatform = new Map();
  for (const p of solvedUserProblems) {
    let plat = (p.platform || "leetcode").toLowerCase().trim();
    if (plat === "geeksforgeeks") plat = "gfg";
    if (!solvedByPlatform.has(plat)) solvedByPlatform.set(plat, new Set());
    solvedByPlatform.get(plat).add(p.title.toLowerCase().trim());
  }

  let curatedSheetSolved = 0;
  let totalCuratedSheetProblems = 0;
  for (const sheet of sheets) {
    let plat = (sheet.platform || "").toLowerCase().trim();
    if (plat === "geeksforgeeks") plat = "gfg";
    const solvedTitles = solvedByPlatform.get(plat) || new Set();

    for (const phase of sheet.phases) {
      for (const topic of phase.topics) {
        totalCuratedSheetProblems += topic.problems.length;
        for (const prob of topic.problems) {
          if (solvedTitles.has(prob.title.toLowerCase().trim())) curatedSheetSolved++;
        }
      }
    }
  }
  return { curatedSheetSolved, totalCuratedSheetProblems };
};

module.exports = { aggregateDifficulty, buildManualDiff, computeCuratedSheetStats };
