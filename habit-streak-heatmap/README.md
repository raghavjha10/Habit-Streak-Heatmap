# StreakMap — Habit Streak Heatmap

A GitHub contribution-style habit tracker built with **React 18** and pure CSS — no UI library dependencies.

## ✨ Features

- **GitHub-style heatmap** — monthly calendar grid, click any past day to toggle
- **Streak calculation** — current streak, longest streak, weekly rate
- **Multi-category habits** — Health, Mind, Productivity, Creativity, Social, Wellness
- **Motivational stats cards** — Aceternity-style animated glow cards
- **Week pill view** — last 7 days at a glance per habit
- **Add / Delete habits** — emoji icon picker, category selector, weekly target slider
- **Celebration animation** — sparkle burst on completion
- **Persistent storage** — `localStorage`, survives page refresh
- **Fully responsive** — works on mobile

## 🗂️ File Structure

```
habit-streak-heatmap/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component + modal toggle
    ├── App.css               # Global design tokens & animations
    ├── context/
    │   └── HabitContext.jsx  # useReducer state, localStorage, CRUD
    ├── utils/
    │   └── dateUtils.js      # Date helpers, streak calc, heat level
    └── components/
        ├── Header.jsx / .css         # Sticky header + daily progress bar
        ├── Dashboard.jsx / .css      # Grid layout + sort/filter controls
        ├── StatsOverview.jsx / .css  # 4 animated stat cards
        ├── CategoryFilter.jsx / .css # Category tab pills
        ├── HabitCard.jsx / .css      # Main habit card (stats + week pills)
        ├── Heatmap.jsx / .css        # Monthly heatmap grid with tooltip
        └── AddHabitModal.jsx / .css  # Modal with icon picker + form
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🎓 Concepts Demonstrated

| Concept | Where |
|---|---|
| Date manipulation | `utils/dateUtils.js` — streak calc, month grids, day offsets |
| Visualization | `Heatmap.jsx` — CSS grid, color intensity, hover tooltip |
| State updates | `HabitContext.jsx` — `useReducer` + `localStorage` persistence |
| UI creativity | Glow cards, sparkle animation, gradient borders, shimmer effect |
| Component composition | Dashboard → HabitCard → Heatmap chain |
| Context API | `HabitProvider` consumed via `useHabits()` hook |

## 🎨 Design System

- **Background**: Deep space `#0a0a0f` with violet nebula gradient
- **Accent**: Violet `#7c3aed` + Emerald `#10b981`
- **Typography**: Inter (UI) + JetBrains Mono (numbers/dates)
- **Cards**: Glassmorphism with per-category glow borders
- **Animations**: `fadeInUp`, `scaleIn`, `shimmer`, `streak-bounce`, `confetti-pop`

## 📦 Bonus: Category Filtering

Habits are tagged with one of 6 categories. The filter bar shows only categories in use with live counts. Combining with the sort dropdown (Streak / Name / Newest) gives powerful organisation.
