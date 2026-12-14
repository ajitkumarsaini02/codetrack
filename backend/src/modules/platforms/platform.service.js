const CodingProfile = require("../../models/CodingProfile");
const CodingStats = require("../../models/CodingStats");
const { syncUserPlatforms } = require("./sync.service");

const ALLOWED_PLATFORMS = ["leetcode", "codechef", "codeforces", "gfg", "github"];

const getProfileUrl = (platform, username) => {
  const urls = {
    leetcode: `https://leetcode.com/${username}/`,
    codeforces: `https://codeforces.com/profile/${username}`,
    codechef: `https://www.codechef.com/users/${username}`,
    gfg: `https://www.geeksforgeeks.org/user/${username}/`,
    github: `https://github.com/${username}`,
  };
  return urls[platform.toLowerCase()] || "";
};

const upsertUserPlatform = async (userId, { platform, username, profileUrl }) => {
  const norm = platform.toLowerCase().trim();
  if (!ALLOWED_PLATFORMS.includes(norm)) {
    const err = new Error(`Invalid platform. Allowed values: ${ALLOWED_PLATFORMS.join(", ")}`);
    err.statusCode = 400;
    throw err;
  }

  const url = (profileUrl && profileUrl.trim()) || getProfileUrl(norm, username.trim());
  const profile = await CodingProfile.findOneAndUpdate(
    { user: userId, platform: norm },
    {
      user: userId,
      platform: norm,
      username: username.trim(),
      profileUrl: url,
      syncStatus: "pending",
      syncError: "",
    },
    { upsert: true, new: true, runValidators: true },
  );

  syncUserPlatforms(userId).catch((err) => {
    console.error(`Auto-sync failed for ${norm}:`, err.message);
  });

  return { profile, normalizedPlatform: norm };
};

const removeUserPlatform = async (userId, id) => {
  const query = { user: userId };
  if (id.match(/^[0-9a-fA-F]{24}$/)) query._id = id;
  else query.platform = id.toLowerCase();

  const profile = await CodingProfile.findOneAndDelete(query);
  if (!profile) return null;

  await CodingStats.findOneAndDelete({ user: userId, platform: profile.platform });
  return profile;
};

module.exports = { getProfileUrl, upsertUserPlatform, removeUserPlatform };
