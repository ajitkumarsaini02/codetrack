const Problem = require("../../models/Problem");
const { listProblems, createProblemRecord, updateProblemRecord } = require("./problem.service");

const getProblems = async (req, res, next) => {
  try {
    const { problems, pagination } = await listProblems(req.user._id, req.query);
    res.json({ success: true, data: problems, pagination });
  } catch (error) {
    next(error);
  }
};

const createProblem = async (req, res, next) => {
  try {
    const problem = await createProblemRecord(req.user._id, req.body);
    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    next(error);
  }
};

const getProblemById = async (req, res, next) => {
  try {
    const problem = await Problem.findOne({ _id: req.params.id, user: req.user._id });
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }
    res.json({ success: true, data: problem });
  } catch (error) {
    next(error);
  }
};

const updateProblem = async (req, res, next) => {
  try {
    const problem = await updateProblemRecord(req.user._id, req.params.id, req.body);
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }
    res.json({ success: true, data: problem });
  } catch (error) {
    next(error);
  }
};

const deleteProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!problem) {
      return res.status(404).json({ success: false, message: "Problem not found" });
    }
    res.json({ success: true, message: "Problem deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProblems, createProblem, getProblemById, updateProblem, deleteProblem };
