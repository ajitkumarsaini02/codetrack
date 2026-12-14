const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const env = require("./config/env");

const app = express();

app.set("trust proxy", 1);
app.use(helmet());

const allowedOrigins = (env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, "");
      if (
        allowedOrigins.includes(cleanOrigin) ||
        cleanOrigin.endsWith(".vercel.app") ||
        process.env.NODE_ENV !== "production"
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "10kb" }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10000,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);

// Health checks
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CodeTrack API is running",
  });
});

app.get("/api/health", (req, res) => {
  const isConnected = require("mongoose").connection.readyState === 1;
  res.json({
    success: true,
    status: "OK",
    database: isConnected ? "connected" : "disconnected",
    message: "CodeTrack backend is healthy",
  });
});

// Automatically rewrite requests missing '/api' prefix (e.g. /auth/login -> /api/auth/login)
app.use((req, res, next) => {
  if (!req.url.startsWith("/api") && req.path !== "/") {
    req.url = `/api${req.url}`;
  }
  next();
});

// API routes
app.use("/api/auth", require("./modules/auth/auth.routes"));
app.use("/api/dashboard", require("./modules/dashboard/dashboard.routes"));
app.use("/api/problems", require("./modules/problems/problem.routes"));
app.use("/api/platforms", require("./modules/platforms/platform.routes"));
app.use("/api/analytics", require("./modules/analytics/analytics.routes"));
app.use("/api/leaderboard", require("./modules/leaderboard/leaderboard.routes"));
app.use("/api/profile", require("./modules/profile/profile.routes"));
app.use("/api/revisions", require("./modules/revisions/revision.routes"));
app.use("/api/friends", require("./modules/friends/friendship.routes"));
app.use("/api/settings", require("./modules/settings/settings.routes"));
app.use("/api/sheets", require("./modules/sheets/sheet.routes"));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Error handler — must be last
const errorMiddleware = require("./middleware/error.middleware");
app.use(errorMiddleware);

module.exports = app;
