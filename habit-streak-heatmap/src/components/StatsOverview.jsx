import { useHabits } from "../context/HabitContext";
import { calcStreaks, getTodayStr, getLastNDays } from "../utils/dateUtils";
import "./StatsOverview.css";

export default function StatsOverview() {
  const { habits } = useHabits();
  const today = getTodayStr();

  const completedToday = habits.filter(h => h.completions[today]).length;
  const totalToday = habits.length;
  const pct = totalToday ? Math.round((completedToday / totalToday) * 100) : 0;

  const allStreaks = habits.map(h => calcStreaks(h.completions).currentStreak);
  const bestStreak = Math.max(0, ...habits.map(h => calcStreaks(h.completions).longestStreak));
  const avgStreak = allStreaks.length
    ? Math.round(allStreaks.reduce((a, b) => a + b, 0) / allStreaks.length)
    : 0;

  // 30-day overall completion
  const last30 = getLastNDays(30);
  let totalSlots = 0, totalDone = 0;
  habits.forEach(h => {
    last30.forEach(d => {
      totalSlots++;
      if (h.completions[d]) totalDone++;
    });
  });
  const monthRate = totalSlots ? Math.round((totalDone / totalSlots) * 100) : 0;

  const stats = [
    {
      label: "Today's Progress",
      value: `${completedToday}/${totalToday}`,
      sub: `${pct}% complete`,
      icon: "✅",
      color: "#10b981",
      glow: "rgba(16,185,129,0.15)",
      progress: pct,
    },
    {
      label: "Best Streak",
      value: `${bestStreak}d`,
      sub: "personal record",
      icon: "🔥",
      color: "#f59e0b",
      glow: "rgba(245,158,11,0.15)",
    },
    {
      label: "Avg Streak",
      value: `${avgStreak}d`,
      sub: "across all habits",
      icon: "⚡",
      color: "#7c3aed",
      glow: "rgba(124,58,237,0.15)",
    },
    {
      label: "30-Day Rate",
      value: `${monthRate}%`,
      sub: "overall consistency",
      icon: "📊",
      color: "#0ea5e9",
      glow: "rgba(14,165,233,0.15)",
      progress: monthRate,
    },
  ];

  return (
    <div className="stats-overview">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className="stat-card"
          style={{ "--card-color": s.color, "--card-glow": s.glow, animationDelay: `${i * 80}ms` }}
        >
          <div className="stat-card-shine" />
          <div className="stat-card-top">
            <span className="stat-icon">{s.icon}</span>
            <span className="stat-label">{s.label}</span>
          </div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-sub">{s.sub}</div>
          {s.progress !== undefined && (
            <div className="stat-progress-bar">
              <div
                className="stat-progress-fill"
                style={{ width: `${s.progress}%` }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
