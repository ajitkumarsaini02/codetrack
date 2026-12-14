import { api } from "./client";

export const dashboardApi = {
  getDashboard: async () => (await api.get("/dashboard")).data,
};

export const problemApi = {
  getProblems: async (params = {}) => (await api.get("/problems", { params })).data,
  createProblem: async (problemData) => (await api.post("/problems", problemData)).data,
  getProblemById: async (id) => (await api.get(`/problems/${id}`)).data,
  updateProblem: async (id, updates) => (await api.put(`/problems/${id}`, updates)).data,
  deleteProblem: async (id) => (await api.delete(`/problems/${id}`)).data,
};

export const sheetApi = {
  getSheets: async () => (await api.get("/sheets")).data,
  getSheetById: async (id, params) => (await api.get(`/sheets/${id}`, { params })).data,
  trackProblem: async (payload) => (await api.post("/sheets/track", payload)).data,
  importAll: async () => (await api.post("/sheets/import-all")).data,
};
