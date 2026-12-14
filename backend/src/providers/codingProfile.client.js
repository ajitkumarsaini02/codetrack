const { normalizeStats } = require("./codingProfile.normalize");

const BASE_URL =
  process.env.CODING_PROFILE_SERVICE_URL ||
  "https://coding-profile-service-v2-0.onrender.com";

const REQUEST_TIMEOUT_MS = 25000;

const fetchJsonFromService = async (url) => {
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json", "User-Agent": "CodeTrack/2.0" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(
      `Coding profile service returned HTTP ${response.status}: ${response.statusText}`,
    );
  }
  return response.json();
};

const fetchBatchStats = async (platformsMap = {}) => {
  const queryParams = new URLSearchParams();
  for (const [platform, username] of Object.entries(platformsMap)) {
    if (username && username.trim()) {
      queryParams.set(platform.toLowerCase().trim(), username.trim());
    }
  }

  const queryString = queryParams.toString();
  if (!queryString) return [];

  const data = await fetchJsonFromService(`${BASE_URL}/stats?${queryString}`);
  const profiles = Array.isArray(data?.profiles) ? data.profiles : [];
  return profiles.filter((item) => item && !item.error && item.platform).map(normalizeStats);
};

const fetchSingleStats = async (platform, username) => {
  if (!platform || !username) throw new Error("Platform and username are required");

  const normalizedPlatform = platform.toLowerCase().trim();
  const trimmedUser = username.trim();
  const url = `${BASE_URL}/stats?${encodeURIComponent(normalizedPlatform)}=${encodeURIComponent(trimmedUser)}`;

  const data = await fetchJsonFromService(url);
  const profiles = Array.isArray(data?.profiles) ? data.profiles : [];
  const match = profiles.find(
    (p) => p && p.platform && p.platform.toLowerCase() === normalizedPlatform,
  );

  if (!match) {
    const errItem = profiles.find((p) => p?.error);
    if (errItem) throw new Error(`Profile lookup failed: ${errItem.error}`);
    throw new Error(`No statistics returned for ${normalizedPlatform} user "${trimmedUser}"`);
  }
  if (match.error) throw new Error(`Profile lookup failed: ${match.error}`);

  return normalizeStats(match);
};

module.exports = { BASE_URL, normalizeStats, fetchBatchStats, fetchSingleStats };
