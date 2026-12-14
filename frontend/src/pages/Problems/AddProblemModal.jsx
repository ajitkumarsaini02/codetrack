import { useState } from "react";
import { X } from "lucide-react";
import Button from "../../components/Button";

const defaultForm = {
  title: "",
  platform: "leetcode",
  topic: "Array",
  difficulty: "Easy",
  status: "Todo",
  problemUrl: "",
};

const AddProblemModal = ({ onClose, onSubmit, submitting }) => {
  const [formData, setFormData] = useState(defaultForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onSubmit(formData, () => setFormData(defaultForm));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add DSA Problem</h3>
          <button className="modal-close-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Problem Title *</label>
            <input type="text" required placeholder="e.g. Trapping Rain Water" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group">
              <label>Platform</label>
              <select value={formData.platform} onChange={(e) => setFormData({ ...formData, platform: e.target.value })}>
                <option value="leetcode">LeetCode</option>
                <option value="codeforces">Codeforces</option>
                <option value="codechef">CodeChef</option>
                <option value="gfg">GeeksforGeeks</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select value={formData.difficulty} onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group">
              <label>Topic / Category</label>
              <input type="text" placeholder="e.g. Dynamic Programming" value={formData.topic} onChange={(e) => setFormData({ ...formData, topic: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="Todo">Todo</option>
                <option value="Attempted">Attempted</option>
                <option value="Solved">Solved</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Problem URL (optional)</label>
            <input type="url" placeholder="https://leetcode.com/problems/..." value={formData.problemUrl} onChange={(e) => setFormData({ ...formData, problemUrl: e.target.value })} />
          </div>
          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Add Problem"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProblemModal;
