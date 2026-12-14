import { api } from "./client";

export const platformApi = {
  getPlatforms: async () => (await api.get("/platforms")).data,
  addPlatform: async ({ platform, username, profileUrl }) =>
    (await api.post("/platforms", { platform, username, profileUrl })).data,
  deletePlatform: async (idOrPlatform) =>
    (await api.delete(`/platforms/${idOrPlatform}`)).data,
  syncPlatforms: async () => (await api.post("/platforms/sync")).data,
  syncPlatform: async (platform) => (await api.post(`/platforms/${platform}/sync`)).data,
};

export const leaderboardApi = {
  getLeaderboard: async (params = {}) => (await api.get("/leaderboard", { params })).data,
};

export const analyticsApi = {
  getAnalytics: async () => (await api.get("/analytics")).data,
};
