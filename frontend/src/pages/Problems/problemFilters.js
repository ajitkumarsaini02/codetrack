export const filterProblemsList = (problems, search, difficulty, status) =>
  problems.filter((problem) => {
    const topicText = Array.isArray(problem.topics) ? problem.topics.join(" ") : problem.topic || "";
    const matchesSearch =
      problem.title?.toLowerCase().includes(search.toLowerCase()) ||
      topicText.toLowerCase().includes(search.toLowerCase());
    const matchesDiff = difficulty === "All" || problem.difficulty === difficulty;
    const normStatus = (problem.status || "").toLowerCase();
    const matchesStatus =
      status === "All" || normStatus === status.toLowerCase() || (status === "Attempted" && normStatus === "revision");
    return matchesSearch && matchesDiff && matchesStatus;
  });
