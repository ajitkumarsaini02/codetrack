const Problem = require("../../models/Problem");
const { syncDailyProgressCount } = require("../../utils/dailyProgress");
const {
  normalizePlatform,
  buildPlatformFilter,
  normalizeDifficulty,
} = require("./sheet.helpers");

const upsertSheetProblem = async (userId, { title, platform, difficulty, topic, problemUrl, status }) => {
  const nextStatus = status ? status.toLowerCase() : "solved";
  const normPlatform = normalizePlatform(platform);
  const cleanDifficulty = normalizeDifficulty(difficulty);
  const trimmedTitle = title.trim();
  const escaped = trimmedTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const existing = await Problem.findOne({
    user: userId,
    title: new RegExp(`^${escaped}$`, "i"),
    platform: buildPlatformFilter(normPlatform),
  });

  const wasSolved = existing?.status === "solved";
  const isNowSolved = nextStatus === "solved";
  let problem;

  if (existing) {
    existing.status = nextStatus;
    if (isNowSolved && !wasSolved) existing.solvedAt = new Date();
    else if (!isNowSolved && wasSolved) existing.solvedAt = null;
    if (difficulty) existing.difficulty = cleanDifficulty;
    if (topic && (!existing.topics || existing.topics.length === 0)) existing.topics = [topic];
    if (problemUrl && !existing.problemUrl) existing.problemUrl = problemUrl;
    problem = await existing.save();
  } else {
    problem = await Problem.create({
      user: userId,
      title: trimmedTitle,
      platform: normPlatform,
      difficulty: cleanDifficulty,
      topics: topic ? [topic] : [],
      problemUrl: problemUrl || "",
      status: nextStatus,
      solvedAt: isNowSolved ? new Date() : null,
    });
  }

  await syncDailyProgressCount(userId, wasSolved, isNowSolved);
  return { problem, nextStatus };
};

module.exports = { upsertSheetProblem };
