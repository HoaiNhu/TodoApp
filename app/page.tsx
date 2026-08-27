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
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editedContent, setEditedContent] = useState<string>("");

  //function to handle adding a new todo item
  const handleAdd = () => {
    if (newTodo.trim() === "") return;
    const newTodoItem: Todo = {
      id: Date.now(),
      content: newTodo,
      completed: false,
    };
    setTodos([...todos, newTodoItem]);
    setNewTodo("");
  };

  //function to handle deleting a todo item
  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  //function to handle marking a todo item as completed
  const handleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  //function to start editing a todo item
  const handleStartEditing = (todo: Todo) => {
    setEditingTodo(todo);
    setEditedContent(todo.content);
  };
  //function to handle saving edits to a todo item
  const handleSaveEdit = (id: number) => {
    if (editedContent.trim() === "") return;
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, content: editedContent } : todo,
      ),
    );
    setEditingTodo(null); // Clear the editing state after saving
    setEditedContent(""); // Clear the edited content after saving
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
        onKeyDown={(e) =>
          (e.key === "Enter" && handleAdd()) ||
          (e.key === "Escape" && setNewTodo(""))
        }
      />
      <button onClick={handleAdd}>Add</button>

      <div>
        {todos.map((todo) => (
          <div key={todo.id}>
            {editingTodo?.id === todo.id ? (
              <input
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                onBlur={() => handleSaveEdit(todo.id)} //click ra ngoài là lưu ko cần enter
                onKeyDown={
                  (e) =>
                    (e.key === "Enter" && handleSaveEdit(todo.id)) ||
                    (e.key === "Escape" && setEditingTodo(null)) //set state về null khi nhấn escape
                }
                autoFocus
              />
            ) : (
              <p
                style={{
                  color: todo.completed ? "green" : "red",
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.content}
              </p>
            )}
            <button onClick={() => handleComplete(todo.id)}>Check</button>
            <button onClick={() => handleStartEditing(todo)}>Edit</button>
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}
