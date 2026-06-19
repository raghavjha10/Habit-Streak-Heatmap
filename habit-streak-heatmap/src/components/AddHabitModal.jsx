import { useState } from "react";
import { useHabits, CATEGORIES } from "../context/HabitContext";
import "./AddHabitModal.css";

const EMOJI_OPTIONS = [
  "🧘","🏃","📚","💧","🥗","🛌","✍️","🎯","🧩","🎨",
  "🎵","🏋️","🚴","🧹","🌿","💊","📝","💡","🤸","🧘‍♂️",
  "☕","🥦","🎸","📖","🌅","🏊","🚶","🧠","💪","🌟",
];

export default function AddHabitModal({ onClose }) {
  const { addHabit } = useHabits();
  const [form, setForm] = useState({
    name: "",
    category: "health",
    icon: "🎯",
    target: 7,
  });
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!form.name.trim()) {
      setError("Please enter a habit name");
      return;
    }
    addHabit(form);
    onClose();
  }

  function set(k, v) {
    setForm(f => ({ ...f, [k]: v }));
    setError("");
  }

  return (
    <div className="modal-backdrop animate-fade" onClick={onClose}>
      <div
        className="modal-box animate-scale"
        onClick={e => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="modal-header">
          <h2 className="modal-title">
            <span>✨</span> New Habit
          </h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Icon picker */}
        <div className="form-group">
          <label className="form-label">Icon</label>
          <div className="icon-grid">
            {EMOJI_OPTIONS.map(e => (
              <button
                key={e}
                className={`icon-btn ${form.icon === e ? "selected" : ""}`}
                onClick={() => set("icon", e)}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div className="form-group">
          <label className="form-label">Habit Name</label>
          <input
            className={`form-input ${error ? "error" : ""}`}
            type="text"
            placeholder="e.g. Morning Meditation"
            value={form.name}
            onChange={e => set("name", e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            autoFocus
            maxLength={40}
          />
          {error && <p className="form-error">{error}</p>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <div className="category-grid">
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <button
                key={key}
                className={`cat-pick-btn ${form.category === key ? "selected" : ""}`}
                style={{ "--cat-color": cat.color }}
                onClick={() => set("category", key)}
              >
                <span className="cpb-icon">{cat.icon}</span>
                <span className="cpb-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Weekly target */}
        <div className="form-group">
          <label className="form-label">
            Weekly Target — <span style={{ color: "var(--accent-violet-light)" }}>{form.target}×/week</span>
          </label>
          <input
            type="range"
            min="1"
            max="7"
            value={form.target}
            onChange={e => set("target", Number(e.target.value))}
            className="form-range"
          />
          <div className="range-labels">
            {[1,2,3,4,5,6,7].map(n => (
              <span key={n} className={form.target >= n ? "active" : ""}>{n}</span>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="habit-preview">
          <span className="preview-emoji">{form.icon}</span>
          <div>
            <div className="preview-name">{form.name || "Your Habit Name"}</div>
            <div className="preview-meta" style={{ color: CATEGORIES[form.category]?.color }}>
              {CATEGORIES[form.category]?.icon} {CATEGORIES[form.category]?.label} · {form.target}×/week
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-modal-submit" onClick={handleSubmit}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            Create Habit
          </button>
        </div>
      </div>
    </div>
  );
}
