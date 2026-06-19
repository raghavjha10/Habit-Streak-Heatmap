import { useState } from "react";
import { useHabits } from "../context/HabitContext";
import StatsOverview from "./StatsOverview";
import CategoryFilter from "./CategoryFilter";
import HabitCard from "./HabitCard";
import "./Dashboard.css";

export default function Dashboard() {
  const { habits, CATEGORIES } = useHabits();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("streak");

  const filtered = habits.filter(h =>
    activeCategory === "all" || h.category === activeCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "streak") {
      const as = Object.keys(a.completions).length;
      const bs = Object.keys(b.completions).length;
      return bs - as;
    }
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "created") return b.createdAt.localeCompare(a.createdAt);
    return 0;
  });

  return (
    <div className="dashboard animate-fade-up">
      <StatsOverview />

      <div className="dashboard-controls">
        <CategoryFilter
          active={activeCategory}
          onChange={setActiveCategory}
        />
        <div className="sort-wrap">
          <span className="sort-label">Sort by</span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="streak">Streak</option>
            <option value="name">Name</option>
            <option value="created">Newest</option>
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🌱</div>
          <h3>No habits yet</h3>
          <p>Create your first habit to start tracking your progress</p>
        </div>
      ) : (
        <div className="habits-grid">
          {sorted.map((habit, i) => (
            <div
              key={habit.id}
              style={{ animationDelay: `${i * 60}ms` }}
              className="habit-card-wrapper animate-fade-up"
            >
              <HabitCard habit={habit} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
