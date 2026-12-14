import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { profileApi, settingsApi } from "../../services/api";

const SettingsForm = ({ user, isAuthenticated, onSaved }) => {
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const { theme: appTheme, setTheme: setAppTheme } = useTheme();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [github, setGithub] = useState(user?.github || "");
  const [dailyGoal, setDailyGoal] = useState(() => String(user?.settings?.dailyGoal || "5"));
  const [theme, setTheme] = useState(() => appTheme || user?.settings?.theme || "dark");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    if (isAuthenticated) {
      try {
        await Promise.all([
          profileApi.updateProfile({ name: name.trim(), github: github.trim() }),
          settingsApi.updateSettings({ dailyGoal: Number(dailyGoal), theme }),
        ]);
        updateUser?.({
          name: name.trim(),
          github: github.trim(),
          settings: { ...(user?.settings || {}), dailyGoal: Number(dailyGoal), theme },
        });
        onSaved({ text: "Settings saved successfully! Redirecting to Dashboard...", type: "success" });
        setTimeout(() => navigate("/dashboard"), 500);
      } catch (err) {
        onSaved({ text: err.response?.data?.message || err.message || "Failed to save settings", type: "error" });
      } finally {
        setLoading(false);
      }
    } else {
      updateUser?.({ name: name.trim(), github: github.trim() });
      onSaved({ text: "Settings saved for this session! Redirecting to Dashboard...", type: "success" });
      setLoading(false);
      setTimeout(() => navigate("/dashboard"), 500);
    }
  };

  return (
    <form className="settings-form" onSubmit={handleSubmit}>
      <label>Display Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>Email Address<input type="email" value={email} disabled={isAuthenticated} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
      <label>GitHub Username<input value={github} onChange={(e) => setGithub(e.target.value)} placeholder="e.g. torvalds" /></label>
      <label>
        Daily Problem Goal
        <select value={dailyGoal} onChange={(e) => setDailyGoal(e.target.value)}>
          <option value="1">1 problem</option>
          <option value="3">3 problems</option>
          <option value="5">5 problems</option>
          <option value="10">10 problems</option>
          <option value="15">15 problems</option>
        </select>
      </label>
      <label>
        Theme
        <select
          value={theme}
          onChange={(e) => {
            const nextTheme = e.target.value;
            setTheme(nextTheme);
            setAppTheme(nextTheme);
          }}
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </label>
      <div className="settings-actions">
        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Settings"}</Button>
      </div>
    </form>
  );
};

export default SettingsForm;
