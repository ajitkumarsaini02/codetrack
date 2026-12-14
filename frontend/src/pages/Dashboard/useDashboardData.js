import { useState, useEffect, useCallback } from "react";
import { dashboardApi, platformApi } from "../../services/api";
import { platformDisplayNames } from "./dashboardHelpers";

export const useDashboardData = (isAuthenticated) => {
  const [syncing, setSyncing] = useState(false);
  const [syncingPlatform, setSyncingPlatform] = useState("");
  const [syncMessage, setSyncMessage] = useState("");
  const [liveDashboard, setLiveDashboard] = useState(null);
  const [livePlatforms, setLivePlatforms] = useState([]);

  const reloadDashboard = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const [dashRes, platRes] = await Promise.all([
        dashboardApi.getDashboard().catch(() => null),
        platformApi.getPlatforms().catch(() => null),
      ]);
      if (dashRes?.success) setLiveDashboard(dashRes.data);
      if (platRes?.success) setLivePlatforms(platRes.data || []);
    } catch (err) {
      console.warn("Could not load live dashboard data:", err.message);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    Promise.all([
      dashboardApi.getDashboard().catch(() => null),
      platformApi.getPlatforms().catch(() => null),
    ]).then(([dashRes, platRes]) => {
      if (active) {
        if (dashRes?.success) setLiveDashboard(dashRes.data);
        if (platRes?.success) setLivePlatforms(platRes.data || []);
      }
    });
    return () => { active = false; };
  }, [isAuthenticated]);

  const flashMsg = (msg, ms = 4000) => {
    setSyncMessage(msg);
    setTimeout(() => setSyncMessage(""), ms);
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncMessage("");
    try {
      const res = await platformApi.syncPlatforms();
      flashMsg(res.message || "Platforms synchronized!");
      await reloadDashboard();
    } catch (err) {
      flashMsg(err.response?.data?.message || err.message || "Sync failed");
    } finally {
      setSyncing(false);
    }
  };

  const handleSyncPlatform = async (platformName) => {
    if (!platformName || syncingPlatform) return;
    setSyncingPlatform(platformName);
    const displayName = platformDisplayNames[platformName] || platformName;
    setSyncMessage(`Syncing ${displayName}...`);
    try {
      const res = await platformApi.syncPlatform(platformName);
      flashMsg(res.message || `${displayName} synchronized!`);
      await reloadDashboard();
    } catch (err) {
      await reloadDashboard();
      flashMsg(err.response?.data?.message || err.message || `Failed to sync ${displayName}`, 5000);
    } finally {
      setSyncingPlatform("");
    }
  };

  const handleDeletePlatform = async (platformId, platformName) => {
    if (!window.confirm(`Unlink ${platformName} account?`)) return;
    try {
      await platformApi.deletePlatform(platformId);
      await reloadDashboard();
      flashMsg(`${platformName} unlinked.`);
    } catch (err) {
      flashMsg(err.response?.data?.message || err.message || "Failed to unlink platform");
    }
  };

  return {
    syncing,
    syncingPlatform,
    syncMessage,
    flashMsg,
    liveDashboard,
    livePlatforms,
    reloadDashboard,
    handleSync,
    handleSyncPlatform,
    handleDeletePlatform,
  };
};
