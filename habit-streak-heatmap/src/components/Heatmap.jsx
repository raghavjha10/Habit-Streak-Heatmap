import { useState, useMemo } from "react";
import { useHabits } from "../context/HabitContext";
import {
  getDaysInMonth, getTodayStr, MONTH_NAMES, DAY_NAMES, parseDate
} from "../utils/dateUtils";
import "./Heatmap.css";

export default function Heatmap({ completions, catColor, habitId }) {
  const { toggleCompletion } = useHabits();
  const now = new Date();
  const [viewYear,  setViewYear]  = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth() + 1);
  const [tooltip, setTooltip] = useState(null);
  const today = getTodayStr();

  const days = useMemo(
    () => getDaysInMonth(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  // What day of week does the 1st fall on?
  const firstDow = parseDate(days[0]).getDay();

  function goPrev() {
    if (viewMonth === 1) { setViewMonth(12); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }

  function goNext() {
    const yn = viewMonth === 12 ? viewYear + 1 : viewYear;
    const mn = viewMonth === 12 ? 1 : viewMonth + 1;
    if (yn > now.getFullYear() || (yn === now.getFullYear() && mn > now.getMonth() + 1)) return;
    setViewMonth(mn); setViewYear(yn);
  }

  const isNextDisabled =
    viewYear > now.getFullYear() ||
    (viewYear === now.getFullYear() && viewMonth >= now.getMonth() + 1);

  function cellLevel(date) {
    if (!completions[date]) return 0;
    return 5;
  }

  function handleClick(date) {
    if (date > today) return;
    toggleCompletion(habitId, date);
  }

  // Calculate month completion %
  const daysInMonth = days.filter(d => d <= today);
  const doneDays = daysInMonth.filter(d => completions[d]).length;
  const monthPct = daysInMonth.length ? Math.round((doneDays / daysInMonth.length) * 100) : 0;

  return (
    <div className="heatmap">
      <div className="heatmap-header">
        <div className="heatmap-nav">
          <button className="hm-nav-btn" onClick={goPrev}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polyline points="15 18 9 12 15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="heatmap-month-label">
            {MONTH_NAMES[viewMonth - 1]} {viewYear}
          </span>
          <button className="hm-nav-btn" onClick={goNext} disabled={isNextDisabled}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polyline points="9 18 15 12 9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="heatmap-rate">
          <span style={{ color: catColor, fontWeight: 700 }}>{monthPct}%</span>
          <span className="hm-rate-label"> this month</span>
        </div>
      </div>

      {/* Day labels */}
      <div className="heatmap-grid-wrap">
        <div className="hm-day-labels">
          {DAY_NAMES.map(d => <span key={d}>{d}</span>)}
        </div>

        <div className="heatmap-grid">
          {/* Empty cells for offset */}
          {[...Array(firstDow)].map((_, i) => (
            <div key={`empty-${i}`} className="hm-cell empty" />
          ))}

          {days.map(date => {
            const level = cellLevel(date);
            const isFuture = date > today;
            const isToday = date === today;
            const dayNum = parseInt(date.split("-")[2]);

            return (
              <div
                key={date}
                className={`hm-cell ${level > 0 ? "filled" : ""} ${isFuture ? "future" : ""} ${isToday ? "today" : ""}`}
                style={level > 0 ? {
                  background: catColor,
                  boxShadow: `0 0 6px ${catColor}66`,
                } : {}}
                onClick={() => handleClick(date)}
                onMouseEnter={() => setTooltip({ date, done: level > 0 })}
                onMouseLeave={() => setTooltip(null)}
                title={`${date}${level > 0 ? " ✓" : ""}`}
              >
                <span className="hm-day-num">{dayNum}</span>
                {tooltip?.date === date && (
                  <div className="hm-tooltip">
                    {date}
                    <br />
                    {level > 0 ? "✅ Completed" : isFuture ? "🔒 Future" : "❌ Missed"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="hm-legend">
        <span className="hm-legend-label">Less</span>
        {[0,1,2,3,4].map(l => (
          <div
            key={l}
            className="hm-legend-cell"
            style={l > 0 ? {
              background: catColor,
              opacity: 0.2 + l * 0.2,
            } : {}}
          />
        ))}
        <span className="hm-legend-label">More</span>
      </div>
    </div>
  );
}
