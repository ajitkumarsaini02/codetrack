import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import Header from "../../components/Header";
import { useAuth } from "../../hooks/useAuth";
import SettingsForm from "./SettingsForm";

const Settings = () => {
  const { user, isAuthenticated } = useAuth();
  const [message, setMessage] = useState({ text: "", type: "" });

  return (
    <div className="page">
      <Header title="Settings" subtitle="Customize your CodeTrack experience." />
      <section className="panel settings-panel">
        <div className="panel-heading">
          <div>
            <h3>General Settings</h3>
            <p>Manage your profile and daily goals.</p>
          </div>
        </div>
        {message.text && (
          <div className={`form-alert ${message.type === "error" ? "error" : "success"}`}>
            {message.type === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            <span>{message.text}</span>
          </div>
        )}
        <SettingsForm key={user?._id || user?.email || "guest"} user={user} isAuthenticated={isAuthenticated} onSaved={setMessage} />
      </section>
    </div>
  );
};

export default Settings;
