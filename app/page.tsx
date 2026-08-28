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
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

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

  //function to handle filtering todo items based on their status
  // This function filters the todos based on the selected filter state (all, active, completed)
  //filter is not overwritten, it is just used to filter the todos array and return a new array of filtered todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // for "all" filter
  });

  return (
    <main>
      <h1> Todo App</h1>
      <div>
        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value as "all" | "active" | "completed")
          }
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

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
        {filteredTodos.map((todo) => (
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
