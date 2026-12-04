import { useState } from "react";
import "./App.css";
import Fibonacci from "./Fibonacci";
import TodoMemo from "./TodoMemo";
import TodoFilter from "./TodoFilter";

const TABS = [
  { id: "fibonacci", label: "Fibonacci", Component: Fibonacci },
  { id: "todo", label: "Todo list", Component: TodoMemo },
  { id: "filter", label: "Completed / Incomplete", Component: TodoFilter },
];

export default function App() {
  const [active, setActive] = useState(TABS[0].id);
  const { Component } = TABS.find((t) => t.id === active);
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Exercises</h1>
        <p>Fibonacci, memoised todo list and useMemo filtering in one place</p>
      </header>
      <nav className="tabs" role="tablist" aria-label="Exercises">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            className={t.id === active ? "tab active" : "tab"}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <main className="card" role="tabpanel">
        <Component />
      </main>
    </div>
  );
}
