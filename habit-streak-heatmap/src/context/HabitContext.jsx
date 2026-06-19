import { createContext, useContext, useReducer, useEffect } from "react";
import { getTodayStr, getDateStr } from "../utils/dateUtils";

const HabitContext = createContext(null);

const CATEGORIES = {
  health:      { label: "Health",      icon: "💪", color: "#10b981" },
  mind:        { label: "Mind",        icon: "🧠", color: "#6366f1" },
  productivity:{ label: "Productivity",icon: "⚡", color: "#f59e0b" },
  creativity:  { label: "Creativity",  icon: "🎨", color: "#ec4899" },
  social:      { label: "Social",      icon: "🤝", color: "#0ea5e9" },
  wellness:    { label: "Wellness",    icon: "🌿", color: "#84cc16" },
};

const SEED_HABITS = [
  {
    id: "h1",
    name: "Morning Meditation",
    category: "mind",
    icon: "🧘",
    target: 7,
    createdAt: getDateStr(new Date(Date.now() - 90 * 86400000)),
    completions: generateSeedCompletions(80),
  },
  {
    id: "h2",
    name: "30-min Exercise",
    category: "health",
    icon: "🏃",
    target: 5,
    createdAt: getDateStr(new Date(Date.now() - 60 * 86400000)),
    completions: generateSeedCompletions(65),
  },
  {
    id: "h3",
    name: "Read 20 Pages",
    category: "mind",
    icon: "📚",
    target: 6,
    createdAt: getDateStr(new Date(Date.now() - 45 * 86400000)),
    completions: generateSeedCompletions(50),
  },
  {
    id: "h4",
    name: "Drink 8 Glasses",
    category: "health",
    icon: "💧",
    target: 7,
    createdAt: getDateStr(new Date(Date.now() - 30 * 86400000)),
    completions: generateSeedCompletions(85),
  },
];

function generateSeedCompletions(fillPercent) {
  const completions = {};
  for (let i = 90; i >= 0; i--) {
    if (Math.random() * 100 < fillPercent) {
      const d = new Date(Date.now() - i * 86400000);
      completions[getDateStr(d)] = true;
    }
  }
  return completions;
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_HABIT":
      return { ...state, habits: [...state.habits, action.habit] };

    case "DELETE_HABIT":
      return { ...state, habits: state.habits.filter(h => h.id !== action.id) };

    case "TOGGLE_COMPLETION": {
      const { id, date } = action;
      return {
        ...state,
        habits: state.habits.map(h => {
          if (h.id !== id) return h;
          const completions = { ...h.completions };
          if (completions[date]) delete completions[date];
          else completions[date] = true;
          return { ...h, completions };
        }),
      };
    }

    case "UPDATE_HABIT": {
      return {
        ...state,
        habits: state.habits.map(h =>
          h.id === action.habit.id ? { ...h, ...action.habit } : h
        ),
      };
    }

    default:
      return state;
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem("habit-heatmap-v2");
    if (raw) return JSON.parse(raw);
  } catch {}
  return { habits: SEED_HABITS };
}

export function HabitProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, loadState);

  useEffect(() => {
    localStorage.setItem("habit-heatmap-v2", JSON.stringify(state));
  }, [state]);

  const addHabit = (data) => {
    dispatch({
      type: "ADD_HABIT",
      habit: {
        id: `h${Date.now()}`,
        completions: {},
        createdAt: getTodayStr(),
        ...data,
      },
    });
  };

  const deleteHabit = (id) => dispatch({ type: "DELETE_HABIT", id });

  const toggleCompletion = (id, date = getTodayStr()) =>
    dispatch({ type: "TOGGLE_COMPLETION", id, date });

  const updateHabit = (habit) => dispatch({ type: "UPDATE_HABIT", habit });

  return (
    <HabitContext.Provider
      value={{ habits: state.habits, addHabit, deleteHabit, toggleCompletion, updateHabit, CATEGORIES }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  return useContext(HabitContext);
}

export { CATEGORIES };
