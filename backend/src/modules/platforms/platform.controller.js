const CodingProfile = require("../../models/CodingProfile");
const { syncUserPlatforms, syncSinglePlatform } = require("./sync.service");
const { upsertUserPlatform, removeUserPlatform } = require("./platform.service");

const getPlatforms = async (req, res, next) => {
  try {
    const platforms = await CodingProfile.find({ user: req.user._id });
    res.json({ success: true, data: platforms });
  } catch (error) {
    next(error);
  }
};

const addPlatform = async (req, res, next) => {
  try {
    const { platform, username } = req.body;
    if (!platform || !username) {
      return res.status(400).json({ success: false, message: "Platform and username are required" });
    }
    const { profile, normalizedPlatform } = await upsertUserPlatform(req.user._id, req.body);
    res.status(201).json({
      success: true,
      message: `${normalizedPlatform} profile linked successfully`,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

const deletePlatform = async (req, res, next) => {
  try {
    const profile = await removeUserPlatform(req.user._id, req.params.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: "Platform profile not found" });
    }
    res.json({ success: true, message: `${profile.platform} profile removed successfully` });
  } catch (error) {
    next(error);
  }
};

const syncPlatforms = async (req, res, next) => {
  try {
    const result = await syncUserPlatforms(req.user._id);
    res.json({ success: true, message: "Platform sync completed", data: result });
  } catch (error) {
    next(error);
  }
};

const syncOnePlatform = async (req, res, next) => {
  try {
    const { platform } = req.params;
    const result = await syncSinglePlatform(req.user._id, platform);
    res.json({ success: true, message: `${platform} sync completed`, data: result.stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPlatforms, addPlatform, deletePlatform, syncPlatforms, syncOnePlatform };
