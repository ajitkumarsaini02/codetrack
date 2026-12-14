export const filterSheetProblem = (problem, search, difficultyFilter, statusFilter) => {
  const matchesSearch =
    !search ||
    problem.title.toLowerCase().includes(search.toLowerCase()) ||
    String(problem.id).toLowerCase().includes(search.toLowerCase());

  const matchesDiff =
    difficultyFilter === "All" ||
    problem.difficulty === difficultyFilter ||
    (difficultyFilter === "Easy" && problem.rating != null && problem.rating < 1200) ||
    (difficultyFilter === "Medium" && problem.rating != null && problem.rating >= 1200 && problem.rating < 1800) ||
    (difficultyFilter === "Hard" && problem.rating != null && problem.rating >= 1800) ||
    (difficultyFilter === "Rating" && problem.rating != null);

  const matchesStatus =
    statusFilter === "All" ||
    (statusFilter === "Solved" && problem.status === "solved") ||
    (statusFilter === "Unsolved" && problem.status !== "solved");

  return matchesSearch && matchesDiff && matchesStatus;
};

export const recomputeSheetWithToggle = (prev, problem, nextStatus) => {
  if (!prev) return { nextSheet: prev, overallSolvedCount: 0, newPercentage: 0 };
  const targetTitle = (problem.title || "").toLowerCase().trim();
  let overallSolvedCount = 0;

  const updatedPhases = prev.phases.map((phase) => {
    let phaseSolved = 0;
    const updatedTopics = phase.topics.map((topic) => {
      let topicSolved = 0;
      const updatedProblems = topic.problems.map((p) => {
        const matches = p.id === problem.id || (p.title && p.title.toLowerCase().trim() === targetTitle);
        if (matches) {
          const nowSolved = nextStatus === "solved";
          if (nowSolved) topicSolved++;
          return { ...p, status: nextStatus, isSolved: nowSolved };
        }
        if (p.status === "solved" || Boolean(p.isSolved)) topicSolved++;
        return p;
      });
      phaseSolved += topicSolved;
      return {
        ...topic,
        problems: updatedProblems,
        solvedCount: topicSolved,
        percentage: topic.totalCount > 0 ? Math.round((topicSolved / topic.totalCount) * 100) : 0,
      };
    });
    overallSolvedCount += phaseSolved;
    return {
      ...phase,
      topics: updatedTopics,
      solvedCount: phaseSolved,
      percentage: phase.totalCount > 0 ? Math.round((phaseSolved / phase.totalCount) * 100) : 0,
    };
  });

  const newPercentage = prev.totalProblems > 0 ? Math.round((overallSolvedCount / prev.totalProblems) * 100) : 0;
  return {
    overallSolvedCount,
    newPercentage,
    nextSheet: { ...prev, phases: updatedPhases, solvedProblems: overallSolvedCount, percentage: newPercentage },
  };
};
