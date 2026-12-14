import { useState } from "react";
import { X } from "lucide-react";
import Button from "../../components/Button";
import { platformApi } from "../../services/api";

const LinkPlatformModal = ({ onClose, onLinked }) => {
  const [linkData, setLinkData] = useState({ platform: "leetcode", username: "" });
  const [linkError, setLinkError] = useState("");
  const [linkLoading, setLinkLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLinkError("");
    if (!linkData.username.trim()) return setLinkError("Username is required");
    setLinkLoading(true);
    try {
      await platformApi.addPlatform({ platform: linkData.platform, username: linkData.username.trim() });
      await onLinked();
      onClose();
    } catch (err) {
      setLinkError(err.response?.data?.message || err.message || "Failed to link platform");
    } finally {
      setLinkLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Link Coding Profile</h3>
          <button className="modal-close-btn" onClick={onClose}><X size={18} /></button>
        </div>
        {linkError && <div className="auth-alert error"><span>{linkError}</span></div>}
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Platform</label>
            <select value={linkData.platform} onChange={(e) => setLinkData({ ...linkData, platform: e.target.value })}>
              <option value="leetcode">LeetCode</option>
              <option value="codeforces">Codeforces</option>
              <option value="codechef">CodeChef</option>
              <option value="gfg">GeeksforGeeks</option>
              <option value="github">GitHub</option>
            </select>
          </div>
          <div className="form-group">
            <label>Platform Username</label>
            <input
              type="text"
              required
              placeholder="e.g. tourist, neal, etc."
              value={linkData.username}
              onChange={(e) => setLinkData({ ...linkData, username: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={linkLoading}>{linkLoading ? "Linking..." : "Connect Profile"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LinkPlatformModal;
