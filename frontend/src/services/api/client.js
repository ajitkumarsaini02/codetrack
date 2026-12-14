import axios from "axios";

const rawBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).trim().replace(/\/+$/, "");

const API_BASE_URL = rawBaseUrl.endsWith("/api") ? rawBaseUrl : `${rawBaseUrl}/api`;

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 45000,
});

let lastWarmUpAt = 0;
export const warmUpServer = () => {
  const now = Date.now();
  if (now - lastWarmUpAt < 60000) return;
  lastWarmUpAt = now;
  api.get("/health", { timeout: 45000 }).catch(() => {});
};

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("codetrack_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    const isTimeoutOrNetwork =
      error.code === "ECONNABORTED" ||
      error.message?.toLowerCase().includes("timeout") ||
      !error.response;

    const method = (config?.method || "get").toLowerCase();
    const isRetryable =
      method === "get" ||
      config?.url?.includes("/auth/login") ||
      config?.url?.includes("/auth/register");

    if (isTimeoutOrNetwork && config && isRetryable && !config._retried) {
      config._retried = true;
      await new Promise((resolve) => setTimeout(resolve, 1200));
      return api(config);
    }

    if (error.response?.status === 401) {
      localStorage.removeItem("codetrack_token");
      localStorage.removeItem("codetrack_user");
    }

    if (isTimeoutOrNetwork) {
      error.message =
        "Server is waking up or unreachable right now. Please try again in a few seconds.";
    }
    return Promise.reject(error);
  },
);
