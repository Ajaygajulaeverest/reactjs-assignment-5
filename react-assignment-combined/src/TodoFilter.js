import { useState, useEffect, useMemo } from "react";

const URL = "https://jsonplaceholder.typicode.com/todos";

export default function TodoFilter() {
  const [todos, setTodos] = useState([]);
  const [view, setView] = useState(null); // "completed" | "incomplete" | null
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(URL)
      .then((r) => r.json())
      .then((data) => !cancelled && setTodos(data))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const completed = useMemo(() => todos.filter((t) => t.completed === true), [todos]);
  const incomplete = useMemo(() => todos.filter((t) => t.completed === false), [todos]);
  const shown = view === "completed" ? completed : view === "incomplete" ? incomplete : [];

  return (
    <section className="filter">
      <h2>Todos from the web</h2>
      <div className="row">
        <button
          type="button"
          className={view === "completed" ? "" : "secondary"}
          onClick={() => setView("completed")}
        >
          completed items
        </button>
        <button
          type="button"
          className={view === "incomplete" ? "" : "secondary"}
          onClick={() => setView("incomplete")}
        >
          incomplete items
        </button>
      </div>
      {error && <p className="error">Could not load todos.</p>}
      <ul className="items">
        {shown.map((t) => (
          <li key={t.id} className={view === "completed" ? "done" : "pending"}>
            {t.id} - Title: {t.title}
            {view === "completed" ? " completed" : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}
