import { useHabits, CATEGORIES } from "../context/HabitContext";
import "./CategoryFilter.css";

export default function CategoryFilter({ active, onChange }) {
  const { habits } = useHabits();

  const counts = { all: habits.length };
  habits.forEach(h => {
    counts[h.category] = (counts[h.category] || 0) + 1;
  });

  return (
    <div className="cat-filter">
      <button
        className={`cat-btn ${active === "all" ? "active" : ""}`}
        onClick={() => onChange("all")}
        data-cat="all"
      >
        <span className="cat-icon">🌐</span>
        <span className="cat-label">All</span>
        <span className="cat-count">{counts.all}</span>
      </button>

      {Object.entries(CATEGORIES).map(([key, cat]) => (
        counts[key] > 0 && (
          <button
            key={key}
            className={`cat-btn ${active === key ? "active" : ""}`}
            onClick={() => onChange(key)}
            style={{ "--cat-color": cat.color }}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-label">{cat.label}</span>
            <span className="cat-count">{counts[key]}</span>
          </button>
        )
      ))}
    </div>
  );
}
