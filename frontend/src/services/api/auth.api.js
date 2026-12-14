import { api } from "./client";

export const authApi = {
  register: async (userData) => (await api.post("/auth/register", userData)).data,
  login: async (credentials) => (await api.post("/auth/login", credentials)).data,
  getMe: async () => (await api.get("/auth/me")).data,
};

export const profileApi = {
  getProfile: async () => (await api.get("/profile")).data,
  updateProfile: async (updates) => (await api.put("/profile", updates)).data,
};

export const settingsApi = {
  getSettings: async () => (await api.get("/settings")).data,
  updateSettings: async (settings) => (await api.put("/settings", settings)).data,
};
