const { handleGitHubError, fetchGitHubRepoTotals } = require("./github.helpers");

const fetchGitHubStats = async (username) => {
  if (!username) throw new Error("GitHub username is required");

  const cleanUser = username.trim();
  const headers = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "CodeTrack/2.0",
  };
  const githubToken = process.env.GITHUB_TOKEN?.trim();
  if (githubToken) headers.Authorization = `Bearer ${githubToken}`;

  const userResponse = await fetch(
    `https://api.github.com/users/${encodeURIComponent(cleanUser)}`,
    { headers, signal: AbortSignal.timeout(10000) },
  );

  if (!userResponse.ok) await handleGitHubError(userResponse, cleanUser);

  const user = await userResponse.json();
  const { totalStars, totalForks } = await fetchGitHubRepoTotals(cleanUser, headers);

  return {
    platform: "github",
    username: user.login,
    totalSolved: Number(user.public_repos || 0),
    easySolved: 0,
    mediumSolved: 0,
    hardSolved: 0,
    rating: totalStars,
    maxRating: totalStars,
    globalRank: user.followers ? Number(user.followers) : null,
    countryRank: null,
    contestsParticipated: 0,
    stars: totalStars,
    streak: 0,
    badges: [],
    certifications: 0,
    details: {
      name: user.name || "",
      bio: user.bio || "",
      avatar_url: user.avatar_url || "",
      public_repos: user.public_repos || 0,
      followers: user.followers || 0,
      following: user.following || 0,
      public_gists: user.public_gists || 0,
      totalStars,
      totalForks,
    },
  };
};

module.exports = { fetchGitHubStats };
