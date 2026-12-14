const { sheets } = require("../../data/sheetsData");
const Problem = require("../../models/Problem");
const { normalizePlatform, buildPlatformFilter, buildSolvedTitlesByPlatform } = require("./sheet.helpers");

const getSheetsSummaries = async (user) => {
  let solvedMap = new Map();
  if (user) {
    const solved = await Problem.find({ user: user._id, status: "solved" }).select("title platform");
    solvedMap = buildSolvedTitlesByPlatform(solved);
  }

  return sheets.map((sheet) => {
    const solvedTitles = solvedMap.get(normalizePlatform(sheet.platform)) || new Set();
    let totalProblems = 0;
    let solvedCount = 0;

    sheet.phases.forEach((phase) => {
      phase.topics.forEach((topic) => {
        totalProblems += topic.problems.length;
        if (user) {
          topic.problems.forEach((prob) => {
            if (solvedTitles.has(prob.title.toLowerCase().trim())) solvedCount++;
          });
        }
      });
    });

    return {
      id: sheet.id,
      name: sheet.name,
      tagline: sheet.tagline,
      platform: sheet.platform,
      iconColor: sheet.iconColor,
      accentColor: sheet.accentColor,
      description: sheet.description,
      totalProblems,
      phaseCount: sheet.phases.length,
      solvedCount,
      progressPercentage: totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0,
    };
  });
};

const getEnrichedSheet = async (sheet, user) => {
  const userStatusMap = new Map();
  if (user) {
    const filter = buildPlatformFilter(normalizePlatform(sheet.platform));
    const userProblems = await Problem.find({ user: user._id, platform: filter }).select("title status _id");
    for (const p of userProblems) {
      userStatusMap.set(p.title.toLowerCase().trim(), { status: p.status, id: p._id });
    }
  }

  let overallTotal = 0;
  let overallSolved = 0;
  const enrichedPhases = sheet.phases.map((phase) => {
    let phaseTotal = 0;
    let phaseSolved = 0;
    const enrichedTopics = phase.topics.map((topic) => {
      let topicSolved = 0;
      const enrichedProblems = topic.problems.map((prob) => {
        const entry = userStatusMap.get(prob.title.toLowerCase().trim());
        const status = entry ? entry.status : "todo";
        const isSolved = status === "solved";
        if (isSolved) topicSolved++;
        return { ...prob, status, isSolved, mongoId: entry ? entry.id : null };
      });
      phaseTotal += topic.problems.length;
      phaseSolved += topicSolved;
      return {
        ...topic,
        problems: enrichedProblems,
        totalCount: topic.problems.length,
        solvedCount: topicSolved,
        percentage: topic.problems.length > 0 ? Math.round((topicSolved / topic.problems.length) * 100) : 0,
      };
    });
    overallTotal += phaseTotal;
    overallSolved += phaseSolved;
    return {
      ...phase,
      topics: enrichedTopics,
      totalCount: phaseTotal,
      solvedCount: phaseSolved,
      percentage: phaseTotal > 0 ? Math.round((phaseSolved / phaseTotal) * 100) : 0,
    };
  });

  return {
    ...sheet,
    phases: enrichedPhases,
    totalProblems: overallTotal,
    solvedProblems: overallSolved,
    percentage: overallTotal > 0 ? Math.round((overallSolved / overallTotal) * 100) : 0,
  };
};

module.exports = { getSheetsSummaries, getEnrichedSheet };
