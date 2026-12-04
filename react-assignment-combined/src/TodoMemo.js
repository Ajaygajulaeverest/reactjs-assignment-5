import React, { useState } from "react";

export default function TodoMemo() {
  const [todos, setTodos] = useState([{ id: 0, additem: "Add Todo items" }]);
  const [text, setText] = useState("");
  const [nextId, setNextId] = useState(1);

  const handleAddTodo = () => {
    setTodos(todos.concat({ id: nextId, additem: text }));
    setNextId(nextId + 1);
    setText("");
  };

  return (
    <section className="todo">
      <h2>Todo list</h2>
      <div className="row">
        <input
          type="text"
          aria-label="New todo"
          placeholder="What needs doing?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="button" onClick={handleAddTodo}>
          Add todo
        </button>
      </div>
      <TodoList list={todos} />
    </section>
  );
}

const TodoList = React.memo(({ list }) => (
  <ul className="todo-list">
    {list.map((item) => (
      <TodoItem key={item.id} item={item} />
    ))}
  </ul>
));

const TodoItem = React.memo(({ item }) => <li>{item.additem}</li>);
