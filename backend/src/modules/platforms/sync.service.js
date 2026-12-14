const CodingProfile = require("../../models/CodingProfile");
const SyncLog = require("../../models/SyncLog");
const { fetchBatchStats } = require("../../providers/codingProfile.client");
const { providers, saveSyncedStats, markSyncFailed } = require("./sync.helpers");

const buildBatchStatsMap = async (profiles) => {
  const batchMap = new Map();
  try {
    const platformsMap = {};
    for (const p of profiles) {
      if (providers[p.platform] && p.username) platformsMap[p.platform] = p.username;
    }
    if (Object.keys(platformsMap).length > 0) {
      const list = await fetchBatchStats(platformsMap);
      for (const item of list) {
        if (item?.platform) batchMap.set(item.platform.toLowerCase(), item);
      }
    }
  } catch (err) {
    console.warn("Batch platform sync failed, falling back:", err.message);
  }
  return batchMap;
};

const syncUserPlatforms = async (userId) => {
  const profiles = await CodingProfile.find({ user: userId });
  if (!profiles.length) return { total: 0, successful: 0, failed: 0, results: [] };

  const batchMap = await buildBatchStatsMap(profiles);
  const results = [];

  for (const profile of profiles) {
    const platform = profile.platform.toLowerCase();
    const fetchStats = providers[platform];
    if (!fetchStats) continue;

    const log = await SyncLog.create({ user: userId, platform, status: "started", startedAt: new Date() });
    try {
      const stats = batchMap.get(platform) || (await fetchStats(profile.username));
      if (stats.supported === false) {
        const msg = stats.message || "Platform not supported";
        await markSyncFailed(profile, log, msg);
        results.push({ platform, success: false, message: stats.message });
        continue;
      }
      const updated = await saveSyncedStats(userId, platform, stats, profile, log);
      results.push({ platform, success: true, stats: updated });
    } catch (error) {
      await markSyncFailed(profile, log, error.message);
      results.push({ platform, success: false, message: error.message });
    }
  }

  return {
    total: profiles.length,
    successful: results.filter((item) => item.success).length,
    failed: results.filter((item) => !item.success).length,
    results,
  };
};

const syncSinglePlatform = async (userId, platform) => {
  const norm = platform.toLowerCase().trim();
  const fetchStats = providers[norm];
  if (!fetchStats) throw new Error(`Unsupported platform: ${norm}`);

  const profile = await CodingProfile.findOne({ user: userId, platform: norm });
  if (!profile) throw new Error(`No ${norm} profile linked. Please add it first.`);

  const log = await SyncLog.create({ user: userId, platform: norm, status: "started", startedAt: new Date() });
  try {
    const stats = await fetchStats(profile.username);
    if (stats.supported === false) {
      const msg = stats.message || "Platform not supported";
      await markSyncFailed(profile, log, msg);
      throw new Error(msg);
    }
    const updated = await saveSyncedStats(userId, norm, stats, profile, log);
    return { platform: norm, success: true, stats: updated };
  } catch (error) {
    await markSyncFailed(profile, log, error.message);
    throw error;
  }
};

module.exports = { syncUserPlatforms, syncSinglePlatform };
