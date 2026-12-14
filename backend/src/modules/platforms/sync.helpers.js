const CodingStats = require("../../models/CodingStats");
const { fetchLeetCodeStats } = require("../../providers/leetcode.provider");
const { fetchCodeforcesStats } = require("../../providers/codeforces.provider");
const { fetchCodeChefStats } = require("../../providers/codechef.provider");
const { fetchGFGStats } = require("../../providers/gfg.provider");
const { fetchGitHubStats } = require("../../providers/github.provider");

const providers = {
  leetcode: fetchLeetCodeStats,
  codeforces: fetchCodeforcesStats,
  codechef: fetchCodeChefStats,
  gfg: fetchGFGStats,
  github: fetchGitHubStats,
};

const saveSyncedStats = async (userId, platform, stats, profile, log) => {
  const updatedStats = await CodingStats.findOneAndUpdate(
    { user: userId, platform },
    {
      user: userId,
      platform,
      totalSolved: Number(stats.totalSolved || 0),
      easySolved: Number(stats.easySolved || 0),
      mediumSolved: Number(stats.mediumSolved || 0),
      hardSolved: Number(stats.hardSolved || 0),
      rating: Number(stats.rating || 0),
      maxRating: Number(stats.maxRating || stats.rating || 0),
      globalRank: stats.globalRank || null,
      countryRank: stats.countryRank || null,
      contestsParticipated: Number(stats.contestsParticipated || 0),
      stars: Number(stats.stars || 0),
      streak: Number(stats.streak || 0),
      badges: Array.isArray(stats.badges)
        ? stats.badges.map((b) => (typeof b === "string" ? b : b.name || "Badge"))
        : [],
      certifications: Number(stats.certifications || 0),
      details: stats.details || {},
      lastUpdated: new Date(),
    },
    { upsert: true, new: true, runValidators: true },
  );

  profile.syncStatus = "success";
  profile.syncError = "";
  profile.lastSyncedAt = new Date();
  await profile.save();

  log.status = "success";
  log.message = "Statistics synchronized successfully";
  log.completedAt = new Date();
  await log.save();

  return updatedStats;
};

const markSyncFailed = async (profile, log, message) => {
  profile.syncStatus = "failed";
  profile.syncError = message;
  await profile.save();

  log.status = "failed";
  log.message = message;
  log.completedAt = new Date();
  await log.save();
};

module.exports = { providers, saveSyncedStats, markSyncFailed };
