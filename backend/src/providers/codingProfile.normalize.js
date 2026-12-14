/**
 * Normalizes raw stats from coding-profile-service into consistent schema.
 */
const normalizeStats = (raw) => {
  if (!raw || typeof raw !== "object") return null;

  const platform = String(raw.platform || "").toLowerCase();
  const username = String(raw.username || "");
  const easySolved = Number(raw.easySolved ?? raw.questionsByType?.easy ?? 0);
  const mediumSolved = Number(raw.mediumSolved ?? raw.questionsByType?.medium ?? 0);
  const hardSolved = Number(raw.hardSolved ?? raw.questionsByType?.hard ?? 0);
  const totalSolved = Number(
    raw.totalSolved ?? easySolved + mediumSolved + hardSolved ?? 0,
  );
  const rating = Number(raw.rating || 0);
  const maxRating = Number(raw.maxRating || rating || 0);

  return {
    platform,
    username,
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    rating,
    maxRating,
    globalRank: raw.globalRank != null && raw.globalRank !== "" ? Number(raw.globalRank) : null,
    countryRank: raw.countryRank != null && raw.countryRank !== "" ? Number(raw.countryRank) : null,
    contestsParticipated: Number(raw.contestsParticipated || 0),
    stars: Number(raw.stars || 0),
    streak: Number(raw.streak || 0),
    badges: Array.isArray(raw.badges) ? raw.badges : [],
    certifications: Number(raw.certifications || 0),
    details: {
      cached: Boolean(raw.cached),
      certificationLinks: Array.isArray(raw.certificationLinks)
        ? raw.certificationLinks
        : [],
      questionsByType: raw.questionsByType || null,
    },
  };
};

module.exports = { normalizeStats };
