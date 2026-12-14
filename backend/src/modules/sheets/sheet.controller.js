const { sheets } = require("../../data/sheetsData");
const Problem = require("../../models/Problem");
const { getOptionalUser } = require("./sheet.helpers");
const { getSheetsSummaries, getEnrichedSheet } = require("./sheet.service");
const { upsertSheetProblem } = require("./sheet.track.service");

const getSheets = async (req, res, next) => {
  try {
    const user = await getOptionalUser(req);
    const data = await getSheetsSummaries(user);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getSheetById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const sheet = sheets.find((s) => s.id === id.toLowerCase());
    if (!sheet) {
      return res.status(404).json({
        success: false,
        message: `Sheet "${id}" not found. Available sheets: ${sheets.map((s) => s.id).join(", ")}`,
      });
    }
    const user = await getOptionalUser(req);
    const data = await getEnrichedSheet(sheet, user);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const trackSheetProblem = async (req, res, next) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ success: false, message: "Problem title is required" });
    }
    const { problem, nextStatus } = await upsertSheetProblem(req.user._id, req.body);
    res.json({ success: true, message: `Problem marked as ${nextStatus}`, data: problem });
  } catch (error) {
    next(error);
  }
};

const importAllSheetProblems = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const existing = await Problem.find({ user: userId }).select("title platform");
    const existingSet = new Set(existing.map((e) => `${e.platform}:${e.title.toLowerCase().trim()}`));
    const toInsert = [];

    for (const sheet of sheets) {
      for (const phase of sheet.phases) {
        for (const topic of phase.topics) {
          for (const prob of topic.problems) {
            const key = `${sheet.platform}:${prob.title.toLowerCase().trim()}`;
            if (!existingSet.has(key)) {
              existingSet.add(key);
              toInsert.push({
                user: userId,
                title: prob.title.trim(),
                platform: sheet.platform,
                problemUrl: prob.url || "",
                difficulty: prob.difficulty || "Easy",
                status: "todo",
                topics: [topic.topicName || topic.title || "General"],
              });
            }
          }
        }
      }
    }

    const insertedCount = toInsert.length
      ? (await Problem.insertMany(toInsert, { ordered: false })).length
      : 0;
    const totalNow = await Problem.countDocuments({ user: userId });

    res.json({
      success: true,
      message: `Successfully imported ${insertedCount} questions to your database!`,
      data: { imported: insertedCount, totalProblems: totalNow },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSheets, getSheetById, trackSheetProblem, importAllSheetProblems };
