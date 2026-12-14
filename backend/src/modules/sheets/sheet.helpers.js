const jwt = require("jsonwebtoken");
const env = require("../../config/env");
const User = require("../../models/User");

const getOptionalUser = async (req) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.JWT_SECRET);
    return await User.findById(decoded.id).select("_id");
  } catch {
    return null;
  }
};

const normalizePlatform = (plat) => {
  const clean = (plat || "leetcode").toLowerCase().trim();
  return clean === "geeksforgeeks" ? "gfg" : clean;
};

const buildPlatformFilter = (normPlatform) =>
  normPlatform === "gfg"
    ? { $in: ["gfg", "geeksforgeeks"] }
    : new RegExp(`^${normPlatform}$`, "i");

const normalizeDifficulty = (difficulty) => {
  let clean = difficulty || "Medium";
  if (typeof clean === "string" && clean.startsWith("★")) {
    const ratingNum = parseInt(clean.replace("★", "").trim(), 10);
    if (!isNaN(ratingNum)) {
      if (ratingNum < 1200) return "Easy";
      if (ratingNum < 1800) return "Medium";
      return "Hard";
    }
  }
  return clean;
};

const buildSolvedTitlesByPlatform = (solvedProblems) => {
  const map = new Map();
  for (const p of solvedProblems) {
    const plat = normalizePlatform(p.platform);
    if (!map.has(plat)) map.set(plat, new Set());
    map.get(plat).add(p.title.toLowerCase().trim());
  }
  return map;
};

module.exports = {
  getOptionalUser,
  normalizePlatform,
  buildPlatformFilter,
  normalizeDifficulty,
  buildSolvedTitlesByPlatform,
};
