import { useState } from "react";
import { useHabits, CATEGORIES } from "../context/HabitContext";
import { calcStreaks, getTodayStr, weeklyRate } from "../utils/dateUtils";
import Heatmap from "./Heatmap";
import "./HabitCard.css";

export default function HabitCard({ habit }) {
  const { toggleCompletion, deleteHabit } = useHabits();
  const [showConfirm, setShowConfirm] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const cat = CATEGORIES[habit.category] || CATEGORIES.health;
  const today = getTodayStr();
  const isDoneToday = !!habit.completions[today];
  const { currentStreak, longestStreak } = calcStreaks(habit.completions);
  const wRate = weeklyRate(habit.completions);
  const totalDays = Object.keys(habit.completions).length;

  function handleToggle() {
    if (!isDoneToday) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 800);
    }
    toggleCompletion(habit.id);
  }

  return (
    <div
      className={`habit-card ${isDoneToday ? "done" : ""} ${justCompleted ? "pop" : ""}`}
      style={{ "--cat-color": cat.color }}
    >
      {/* Aceternity border glow */}
      <div className="card-glow-border" />

      <div className="habit-card-header">
        <div className="habit-meta">
          <span className="habit-emoji">{habit.icon}</span>
          <div>
            <div className="habit-name">{habit.name}</div>
            <span className="habit-category" style={{ color: cat.color }}>
              {cat.icon} {cat.label}
            </span>
          </div>
        </div>

        <div className="habit-actions">
          <button
            className={`btn-complete ${isDoneToday ? "completed" : ""}`}
            onClick={handleToggle}
            title={isDoneToday ? "Mark incomplete" : "Mark complete"}
          >
            {isDoneToday ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
              </svg>
            )}
            {isDoneToday ? "Done" : "Mark done"}
          </button>

          <button
            className="btn-icon btn-delete"
            onClick={() => setShowConfirm(true)}
            title="Delete habit"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polyline points="3 6 5 6 21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="habit-stats">
        <div className="hstat">
          <span className="hstat-val">{currentStreak}</span>
          <span className="hstat-label">streak</span>
          {currentStreak > 0 && <span className="fire-icon">🔥</span>}
        </div>
        <div className="hstat-divider" />
        <div className="hstat">
          <span className="hstat-val">{longestStreak}</span>
          <span className="hstat-label">best</span>
        </div>
        <div className="hstat-divider" />
        <div className="hstat">
          <span className="hstat-val">{totalDays}</span>
          <span className="hstat-label">total</span>
        </div>
        <div className="hstat-divider" />
        <div className="hstat">
          <span className="hstat-val">{wRate}%</span>
          <span className="hstat-label">week</span>
        </div>
      </div>

      {/* Weekly mini pills */}
      <WeekPills completions={habit.completions} catColor={cat.color} />

      {/* Heatmap */}
      <Heatmap completions={habit.completions} catColor={cat.color} habitId={habit.id} />

      {/* Delete confirm */}
      {showConfirm && (
        <div className="confirm-overlay animate-fade">
          <div className="confirm-box animate-scale">
            <p>Delete <strong>{habit.name}</strong>?</p>
            <p className="confirm-sub">All progress will be lost.</p>
            <div className="confirm-actions">
              <button className="btn-cancel" onClick={() => setShowConfirm(false)}>Cancel</button>
              <button className="btn-delete-confirm" onClick={() => deleteHabit(habit.id)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Celebration */}
      {justCompleted && <Sparkles />}
    </div>
  );
}

function WeekPills({ completions, catColor }) {
  const days = [];
  const dayLabels = ["S","M","T","W","T","F","S"];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const str = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const label = dayLabels[d.getDay()];
    const done = !!completions[str];
    const isToday = i === 0;
    days.push({ str, label, done, isToday });
  }

  return (
    <div className="week-pills">
      {days.map(({ str, label, done, isToday }) => (
        <div
          key={str}
          className={`week-pill ${done ? "done" : ""} ${isToday ? "today" : ""}`}
          style={done ? { background: catColor, boxShadow: `0 0 8px ${catColor}66` } : {}}
        >
          <span className="wpill-label">{label}</span>
          {done && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <polyline points="20 6 9 17 4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="sparkle"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
            animationDelay: `${i * 60}ms`,
          }}
        >✨</div>
      ))}
    </div>
  );
}
