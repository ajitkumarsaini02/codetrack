const Problem = require("../../models/Problem");
const { syncDailyProgressCount } = require("../../utils/dailyProgress");

const listProblems = async (userId, query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(5000, Math.max(1, Number(query.limit) || 1000));
  const filter = { user: userId };

  if (query.difficulty) filter.difficulty = query.difficulty;
  if (query.status) filter.status = query.status;

  const [problems, total] = await Promise.all([
    Problem.find(filter).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit),
    Problem.countDocuments(filter),
  ]);

  return {
    problems,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  };
};

const createProblemRecord = async (userId, payload) => {
  const isSolved = payload.status === "solved";
  const problem = await Problem.create({
    ...payload,
    user: userId,
    solvedAt: isSolved ? new Date() : null,
  });
  await syncDailyProgressCount(userId, false, isSolved);
  return problem;
};

const updateProblemRecord = async (userId, problemId, payload) => {
  const updates = { ...payload };
  delete updates.user;

  const existing = await Problem.findOne({ _id: problemId, user: userId });
  if (!existing) return null;

  const wasSolved = existing.status === "solved";
  const isNowSolved = updates.status ? updates.status === "solved" : wasSolved;

  if (isNowSolved && !wasSolved) updates.solvedAt = new Date();
  else if (!isNowSolved && wasSolved) updates.solvedAt = null;

  await syncDailyProgressCount(userId, wasSolved, isNowSolved);

  return Problem.findOneAndUpdate({ _id: problemId, user: userId }, updates, {
    new: true,
    runValidators: true,
  });
};

module.exports = { listProblems, createProblemRecord, updateProblemRecord };
