"use client";
import { useState, useEffect } from "react";
import TodoInput from "./components/TodoCom/TodoInput";
import TodoList from "./components/TodoCom/TodoList";
import TodoFilter from "./components/TodoCom/TodoFilter";
import type { Todo } from "./models/TodoModels/TodoModel";

export default function TodoApp() {
  // ✅ Lazy initializer — an toàn vì component này KHÔNG BAO GIỜ chạy ở server
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const storedTodos = localStorage.getItem("todos");
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch (error) {
      console.error("Error loading todos from localStorage:", error);
      localStorage.removeItem("todos");
      return [];
    }
  });

  const [newTodo, setNewTodo] = useState<string>("");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editedContent, setEditedContent] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  // Effect này chỉ còn side effect thật sự: ghi ra localStorage, không setState nào cả
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (newTodo.trim() === "") return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        content: newTodo.trim(),
        completed: false,
      },
    ]);
    setNewTodo("");
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleStartEditing = (todo: Todo) => {
    setEditingTodo(todo.id === editingTodo?.id ? null : todo);
    setEditedContent(todo.content);
  };

  const handleSaveEdit = (id: number) => {
    if (editedContent.trim() === "") return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, content: editedContent } : todo,
      ),
    );
    setEditingTodo(null);
    setEditedContent("");
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const handleClearAll = () => {
    setTodos([]);
    localStorage.removeItem("todos");
  };

  return (
    <main>
      <h1> Todo App</h1>
      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
        onClearAll={handleClearAll}
      />

      <TodoInput value={newTodo} onChange={setNewTodo} onAdd={handleAdd} />

      <TodoList
        todos={filteredTodos}
        editingTodo={editingTodo}
        editedContent={editedContent}
        onEditingTodoChange={setEditedContent}
        onDelete={handleDelete}
        onComplete={handleComplete}
        onStartEditing={handleStartEditing}
        onSaveEdit={handleSaveEdit}
        onCancelEdit={() => {
          setEditingTodo(null);
          setEditedContent("");
        }}
      />
    </main>
  );
}
