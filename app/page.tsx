"use client";
import { useState } from "react";
// import "./globals.css";

type Todo = {
  id: number;
  content: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState<string>("");

  const handleAdd = () => {
    if (newTodo.trim() === "") {
      return;
    }
    const newTodoItem: Todo = {
      id: Date.now(),
      content: newTodo,
      completed: false,
    };
    setTodos([...todos, newTodoItem]);
    setNewTodo("");
  };

  const handleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: true } : todo,
      ),
    );
  };

  return (
    <main>
      <h1> Todo App</h1>
      <input
        placeholder="Enter todo..."
        value={newTodo}
        onChange={(e) => {
          setNewTodo(e.target.value);
        }}
      ></input>
      <button onClick={handleAdd}>Add</button>
      <div>
        {todos.map((todo) => (
          <p key={todo.id} style={{ color: todo.completed ? "green" : "red" }}>
            {/* <p
            key={todo.id}
            className={todo.completed ? "text-green-700" : "text-red-700"}
          > */}
            {todo.content}
            <button onClick={() => handleComplete(todo.id)}>Check</button>
          </p>
        ))}
      </div>
    </main>
  );
}
