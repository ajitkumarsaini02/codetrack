import { useState, useEffect } from "react";
import { sheetApi } from "../../services/api";
import { fallbackSheets, GUEST_STORAGE_KEY, getGuestSolvedMap, saveGuestProblem, overlayGuestProgress } from "./sheetStorage";
import { recomputeSheetWithToggle } from "./sheetHelpers";

export const useSheetsState = (isAuthenticated) => {
  const [sheetsList, setSheetsList] = useState(fallbackSheets);
  const [selectedSheetId, setSelectedSheetId] = useState("leetcode");
  const [currentSheet, setCurrentSheet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedPhases, setExpandedPhases] = useState({});
  const [expandedTopics, setExpandedTopics] = useState({});
  const [toastMessage, setToastMessage] = useState({ text: "", type: "" });

  const showToast = (text, type = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage({ text: "", type: "" }), 3500);
  };

  useEffect(() => {
    let active = true;
    sheetApi.getSheets().then((res) => {
      if (active && res?.success && Array.isArray(res.data)) setSheetsList(res.data);
    }).catch((err) => console.warn("Could not fetch sheets list:", err.message));
    return () => { active = false; };
  }, [isAuthenticated]);

  useEffect(() => {
    let active = true;
    const loadSheet = async () => {
      setLoading(true);
      try {
        const res = await sheetApi.getSheetById(selectedSheetId);
        if (!active || !res?.success || !res.data) return;
        let sheetData = res.data;
        if (!isAuthenticated) {
          sheetData = overlayGuestProgress(sheetData, selectedSheetId);
        } else {
          const guestMap = getGuestSolvedMap();
          const keys = Object.keys(guestMap);
          if (keys.length > 0) {
            await Promise.all(keys.map((k) => {
              const [plat, ...parts] = k.split(":");
              return sheetApi.trackProblem({ title: parts.join(":"), platform: plat, status: "solved" });
            })).catch(() => null);
            localStorage.removeItem(GUEST_STORAGE_KEY);
            const fresh = await sheetApi.getSheetById(selectedSheetId);
            if (active && fresh?.success && fresh.data) sheetData = fresh.data;
          }
        }
        setCurrentSheet(sheetData);
        setSheetsList((prev) => prev.map((s) =>
          s.id === selectedSheetId || s.platform === (sheetData.platform || selectedSheetId)
            ? { ...s, solvedCount: sheetData.solvedProblems || 0, totalProblems: sheetData.totalProblems || s.totalProblems, progressPercentage: sheetData.percentage || 0 }
            : s,
        ));
        setExpandedPhases({});
        setExpandedTopics({});
      } catch (err) {
        console.warn("Could not load sheet details:", err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadSheet();
    return () => { active = false; };
  }, [selectedSheetId, isAuthenticated]);

  const handleToggleSolved = async (problem, topicName) => {
    const nextStatus = problem.status === "solved" || Boolean(problem.isSolved) ? "todo" : "solved";
    if (!isAuthenticated) saveGuestProblem(currentSheet?.platform || selectedSheetId || "leetcode", problem.title, nextStatus);
    setCurrentSheet((prev) => {
      const { nextSheet, overallSolvedCount, newPercentage } = recomputeSheetWithToggle(prev, problem, nextStatus);
      setSheetsList((prevList) => prevList.map((s) =>
        s.id === selectedSheetId || s.platform === (prev?.platform || selectedSheetId)
          ? { ...s, solvedCount: overallSolvedCount, progressPercentage: newPercentage } : s,
      ));
      return nextSheet;
    });
    if (!isAuthenticated) {
      return showToast(nextStatus === "solved" ? `Marked "${problem.title}" as Solved (Saved locally)` : `Marked "${problem.title}" as Todo`);
    }
    try {
      await sheetApi.trackProblem({
        title: problem.title, platform: currentSheet?.platform || "leetcode",
        difficulty: problem.difficulty || "Easy", topic: topicName || "General",
        problemUrl: problem.url || "", status: nextStatus,
      });
      showToast(nextStatus === "solved" ? `Marked "${problem.title}" as Solved!` : `Marked "${problem.title}" as Todo`);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to update status in database", "error");
    }
  };

  return {
    sheetsList, selectedSheetId, setSelectedSheetId, currentSheet, loading,
    expandedPhases, setExpandedPhases, expandedTopics, setExpandedTopics, toastMessage, handleToggleSolved,
  };
};
