const DailyProgress = require("../models/DailyProgress");

/**
 * Adjusts today's DailyProgress counter when a problem's solved state transitions.
 */
const syncDailyProgressCount = async (userId, wasSolved, isNowSolved) => {
  if (wasSolved === isNowSolved) return;

  const todayStr = new Date().toISOString().split("T")[0];
  if (isNowSolved && !wasSolved) {
    await DailyProgress.findOneAndUpdate(
      { user: userId, date: todayStr },
      {
        $inc: { problemsSolved: 1 },
        $setOnInsert: {
          user: userId,
          date: todayStr,
          minutesSpent: 15,
        },
      },
      { upsert: true, new: true },
    );
  } else if (!isNowSolved && wasSolved) {
    await DailyProgress.findOneAndUpdate(
      { user: userId, date: todayStr, problemsSolved: { $gt: 0 } },
      { $inc: { problemsSolved: -1 } },
    );
  }
};

module.exports = { syncDailyProgressCount };
