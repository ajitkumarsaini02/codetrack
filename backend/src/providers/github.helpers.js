const handleGitHubError = async (userResponse, cleanUser) => {
  if (userResponse.status === 404) {
    throw new Error(`GitHub user "${cleanUser}" not found`);
  }

  if (userResponse.status === 403) {
    const remaining = userResponse.headers.get("x-ratelimit-remaining");
    const reset = userResponse.headers.get("x-ratelimit-reset");
    const resetMsg = reset
      ? ` (resets around ${new Date(Number(reset) * 1000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })})`
      : "";

    let errorDetail = "";
    try {
      const errJson = await userResponse.json();
      if (errJson?.message) errorDetail = errJson.message;
    } catch {
      // ignore parse error
    }

    if (remaining === "0" || errorDetail.toLowerCase().includes("rate limit")) {
      throw new Error(
        `GitHub API rate limit reached${resetMsg}. Add a free GITHUB_TOKEN in backend/.env to increase limit to 5,000 req/hr.`,
      );
    }

    throw new Error(
      errorDetail
        ? `GitHub API error (403): ${errorDetail}`
        : "GitHub API request failed with status: 403",
    );
  }

  throw new Error(`GitHub API request failed with status: ${userResponse.status}`);
};

const fetchGitHubRepoTotals = async (cleanUser, headers) => {
  let totalStars = 0;
  let totalForks = 0;
  try {
    const reposResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?per_page=100&type=owner`,
      { headers, signal: AbortSignal.timeout(10000) },
    );
    if (reposResponse.ok) {
      const repos = await reposResponse.json();
      if (Array.isArray(repos)) {
        totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
      }
    }
  } catch (repoErr) {
    console.warn("Could not calculate GitHub stars/forks:", repoErr.message);
  }
  return { totalStars, totalForks };
};

module.exports = { handleGitHubError, fetchGitHubRepoTotals };
