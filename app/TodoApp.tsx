"use client";
import { useState, useEffect } from "react";
import TodoInput from "./components/TodoCom/TodoInput";
import TodoList from "./components/TodoCom/TodoList";
import TodoFilter from "./components/TodoCom/TodoFilter";
import type { Todo } from "./models/TodoModels/TodoModel";

export default function TodoApp() {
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

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    const trimmedTodo = newTodo.trim();
    if (!trimmedTodo) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        content: trimmedTodo,
        completed: false,
      },
    ]);
    setNewTodo("");
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleToggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleStartEditingTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setEditedContent(todo.content);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
    setEditedContent("");
  };

  const handleSaveTodoEdit = (id: number) => {
    const trimmedContent = editedContent.trim();
    if (!trimmedContent) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, content: trimmedContent } : todo,
      ),
    );
    handleCancelEdit();
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const handleClearAll = () => {
    if (todos.length === 0) return;

    const shouldClear = window.confirm("Bạn có muốn xóa tất cả todo không?");
    if (!shouldClear) return;

    setTodos([]);
    localStorage.removeItem("todos");
    handleCancelEdit();
  };

  return (
    <main>
      <h1>Todo App</h1>

      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
        onClearAll={handleClearAll}
      />

      <TodoInput
        value={newTodo}
        onChange={setNewTodo}
        onAdd={handleAddTodo}
        disabled={newTodo.trim() === ""}
      />

      {filteredTodos.length === 0 ? (
        <p>
          {todos.length === 0
            ? "Chưa có todo nào. Hãy thêm việc mới nhé!"
            : "Không có todo nào phù hợp."}
        </p>
      ) : (
        <TodoList
          todos={filteredTodos}
          editingTodo={editingTodo}
          editedContent={editedContent}
          onEditingTodoChange={setEditedContent}
          onDelete={handleDeleteTodo}
          onComplete={handleToggleComplete}
          onStartEditing={handleStartEditingTodo}
          onSaveEdit={handleSaveTodoEdit}
          onCancelEdit={handleCancelEdit}
        />
      )}
    </main>
  );
}
