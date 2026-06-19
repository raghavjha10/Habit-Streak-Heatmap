import { useState } from "react";
import { HabitProvider } from "./context/HabitContext";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import AddHabitModal from "./components/AddHabitModal";
import "./App.css";

export default function App() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <HabitProvider>
      <div className="app">
        <Header onAddHabit={() => setShowAddModal(true)} />
        <main className="main-content">
          <Dashboard />
        </main>
        {showAddModal && (
          <AddHabitModal onClose={() => setShowAddModal(false)} />
        )}
      </div>
    </HabitProvider>
  );
}
