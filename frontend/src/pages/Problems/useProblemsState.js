import { useState, useEffect } from "react";
import { problemApi } from "../../services/api";
import { filterProblemsList } from "./problemFilters";

export const useProblemsState = (isAuthenticated) => {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [status, setStatus] = useState("All");
  const [problems, setProblems] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const showNotification = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    const params = { limit: 2500 };
    if (difficulty !== "All") params.difficulty = difficulty;
    if (status !== "All") params.status = status.toLowerCase();

    problemApi.getProblems(params).then((res) => {
      if (active && res?.success && Array.isArray(res.data)) setProblems(res.data);
    }).catch((err) => console.warn("Failed to load problems:", err.message));

    return () => { active = false; };
  }, [isAuthenticated, difficulty, status]);

  const filteredProblems = filterProblemsList(isAuthenticated ? problems : [], search, difficulty, status);

  const handleStatusChange = async (id, newStatus) => {
    setProblems((prev) => prev.map((p) => (p._id === id || p.id === id ? { ...p, status: newStatus } : p)));
    if (isAuthenticated) {
      try {
        await problemApi.updateProblem(id, { status: newStatus.toLowerCase() });
        showNotification(`Problem status updated to ${newStatus}`);
      } catch (err) {
        showNotification(err.response?.data?.message || "Failed to update status", "error");
      }
    }
  };

  const handleDeleteProblem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) return;
    setProblems((prev) => prev.filter((p) => (p._id || p.id) !== id));
    if (isAuthenticated) {
      try {
        await problemApi.deleteProblem(id);
        showNotification("Problem deleted successfully");
      } catch {
        showNotification("Failed to delete problem from server", "error");
      }
    }
  };

  const handleAddProblem = async (formData, resetForm, closeModal) => {
    setSubmitting(true);
    const payload = {
      title: formData.title.trim(),
      platform: formData.platform.toLowerCase(),
      topics: [formData.topic.trim()],
      difficulty: formData.difficulty,
      status: formData.status.toLowerCase(),
      problemUrl: formData.problemUrl.trim(),
    };
    if (isAuthenticated) {
      try {
        const res = await problemApi.createProblem(payload);
        if (res?.success && res.data) {
          setProblems((prev) => [res.data, ...prev]);
          showNotification("Problem saved to database!");
          closeModal();
          resetForm();
        }
      } catch (err) {
        showNotification(err.response?.data?.message || "Failed to add problem", "error");
      } finally {
        setSubmitting(false);
      }
    } else {
      setProblems((prev) => [{ id: Date.now(), ...payload, topic: formData.topic }, ...prev]);
      showNotification("Problem added to current session");
      closeModal();
      resetForm();
      setSubmitting(false);
    }
  };

  return {
    search, setSearch, difficulty, setDifficulty, status, setStatus,
    filteredProblems, message, submitting,
    handleStatusChange, handleDeleteProblem, handleAddProblem,
  };
};
