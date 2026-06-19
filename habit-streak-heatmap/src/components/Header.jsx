import { useState } from "react";
import { useHabits } from "../context/HabitContext";
import { getTodayStr } from "../utils/dateUtils";
import "./Header.css";

export default function Header({ onAddHabit }) {
  const { habits } = useHabits();
  const today = getTodayStr();

  const completedToday = habits.filter(h => h.completions[today]).length;
  const totalHabits = habits.length;
  const pct = totalHabits ? Math.round((completedToday / totalHabits) * 100) : 0;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="brand-title">StreakMap</h1>
            <p className="brand-subtitle">Habit Intelligence</p>
          </div>
        </div>

        <div className="header-center">
          <div className="daily-progress-wrap">
            <span className="daily-greeting">{greeting()} — </span>
            <span className="daily-stat">
              {completedToday}/{totalHabits} habits done today
            </span>
            <div className="daily-bar">
              <div
                className="daily-bar-fill"
                style={{ width: `${pct}%`, "--pct": pct }}
              />
            </div>
          </div>
        </div>

        <button className="btn-add-habit" onClick={onAddHabit}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          New Habit
        </button>
      </div>
    </header>
  );
}
