import { useEffect, useState } from "react";
import { getToken } from "./auth/auth";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  // Load USER todos
  useEffect(() => {
    fetch(`http://localhost:5000/user/todos?search=${search}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    })
      .then(res => res.json())
      .then(data => setTodos(data));
  }, [search]);

  // Add USER todo
  const addTodo = () => {
    if (!text.trim()) return;

    fetch("http://localhost:5000/user/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ text })
    })
      .then(res => res.json())
      .then(newTodo => {
        setTodos([...todos, newTodo]);
        setText("");
      });
  };

  // Delete USER todo
  const deleteTodo = (id) => {
    fetch(`http://localhost:5000/user/todos/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }).then(() => {
      setTodos(todos.filter(todo => todo._id !== id));
    });
  };

  return (
    <>
      <input
        type="text"
        placeholder="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo._id}>
            {todo.text}
            <button onClick={() => deleteTodo(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
}




