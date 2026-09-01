"use client";
import { useState, useEffect, useMemo } from "react";
import TodoInput from "./components/TodoCom/TodoInput";
import TodoList from "./components/TodoCom/TodoList";
import TodoFilter from "./components/TodoCom/TodoFilter";
import type { Todo } from "./models/TodoModels/TodoModel";
import TodoSearch from "./components/TodoCom/TodoSearch";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const storedTodos = window.localStorage.getItem("todos");
      if (!storedTodos) return [];

      const parsedTodos = JSON.parse(storedTodos) as Todo[];
      return Array.isArray(parsedTodos) ? parsedTodos : [];
    } catch (error) {
      console.error("Error loading todos from localStorage:", error);
      window.localStorage.removeItem("todos");
      return [];
    }
  });

  const [newTodo, setNewTodo] = useState<string>("");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [editedContent, setEditedContent] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving todos to localStorage:", error);
    }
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

  // Delete a todo by its ID
  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Toggle the completion status of a todo by its ID
  const handleToggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Start editing a todo
  const handleStartEditingTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setEditedContent(todo.content);
  };

  // Cancel editing a todo
  const handleCancelEdit = () => {
    setEditingTodo(null);
    setEditedContent("");
  };

  // Save the edited content of a todo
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

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });
  }, [todos, filter]);

  const searchedTodos = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) return filteredTodos;

    return filteredTodos.filter((todo) =>
      todo.content.toLowerCase().includes(normalizedQuery),
    );
  }, [filteredTodos, searchQuery]);

  const sortedTodos = useMemo(() => {
    return [...searchedTodos].sort((a, b) => {
      return sortOrder === "asc"
        ? a.content.localeCompare(b.content)
        : b.content.localeCompare(a.content);
    });
  }, [searchedTodos, sortOrder]);

  const handleClearAll = () => {
    if (todos.length === 0) return;

    const shouldClear = window.confirm("Bạn có muốn xóa tất cả todo không?");
    if (!shouldClear) return;

    setTodos([]);
    handleCancelEdit();
  };

  return (
    <main>
      <h1>Todo App</h1>

      <div>
        <TodoSearch query={searchQuery} onQueryChange={setSearchQuery} />
        <TodoFilter
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          filter={filter}
          onFilterChange={setFilter}
          onClearAll={handleClearAll}
        />
      </div>

      <TodoInput
        value={newTodo}
        onChange={setNewTodo}
        onAdd={handleAddTodo}
        disabled={newTodo.trim() === ""}
      />

      {sortedTodos.length === 0 ? (
        <p>
          {todos.length === 0
            ? "Chưa có todo nào. Hãy thêm việc mới nhé!"
            : "Không có todo nào phù hợp."}
        </p>
      ) : (
        <TodoList
          todos={sortedTodos}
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
