"use client";
import { useState, useEffect, useMemo } from "react";
import TodoInput from "./components/TodoCom/TodoInput";
import TodoList from "./components/TodoCom/TodoList";
import TodoFilter from "./components/TodoCom/TodoFilter";
import type { Todo } from "./models/TodoModels/TodoModel";
import TodoSearch from "./components/TodoCom/TodoSearch";
import CardCom from "./components/CardCom/CardCom";

type SortConfig = {
  mode: "alphabet" | "date";
  dateOrder: "new" | "old";
  alphabetOrder: "asc" | "desc";
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const storedTodos = window.localStorage.getItem("todos");
      if (!storedTodos) return [];

      const parsedTodos = JSON.parse(storedTodos) as Todo[];
      return Array.isArray(parsedTodos)
        ? parsedTodos.map((todo, index) => ({
            ...todo,
            createdAt: todo.createdAt ?? Date.now() + index,
          }))
        : [];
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
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    mode: "date",
    dateOrder: "new",
    alphabetOrder: "asc",
  });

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
        createdAt: Date.now() + prev.length,
      },
    ]);
    setNewTodo("");
  };

  // Delete a todo by its ID
  const handleDeleteTodo = (id: number) => {
    if (!window.confirm("Bạn có muốn xóa todo này không?")) return;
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

  // Filter todos based on the selected filter
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });
  }, [todos, filter]);

  // Search todos based on the search query
  const searchedTodos = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) return filteredTodos;

    return filteredTodos.filter((todo) =>
      todo.content.toLowerCase().includes(normalizedQuery),
    );
  }, [filteredTodos, searchQuery]);

  // Sort the todos based on the selected sort mode and order
  const sortedTodos = useMemo(() => {
    const result = [...searchedTodos];

    return result.sort((a, b) => {
      if (sortConfig.mode === "date") {
        return sortConfig.dateOrder === "new"
          ? b.createdAt - a.createdAt
          : a.createdAt - b.createdAt;
      }

      return sortConfig.alphabetOrder === "asc"
        ? a.content.localeCompare(b.content)
        : b.content.localeCompare(a.content);
    });
  }, [searchedTodos, sortConfig]);

  // Clear all todos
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
        <CardCom>Tổng task: {todos.length}</CardCom>
        <CardCom>
          Tổng task đã hoàn thành:{" "}
          {todos.filter((item) => item.completed).length}
        </CardCom>
        <CardCom>
          Tổng task chưa hoàn thành:{" "}
          {todos.filter((item) => !item.completed).length}
        </CardCom>
      </div>
      <div>
        <TodoSearch query={searchQuery} onQueryChange={setSearchQuery} />
        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          sortMode={sortConfig.mode}
          onSortModeChange={(value) =>
            setSortConfig((prev) => ({ ...prev, mode: value }))
          }
          dateOrder={sortConfig.dateOrder}
          alphabetOrder={sortConfig.alphabetOrder}
          onSortOrderbyDateChange={(value) =>
            setSortConfig((prev) => ({ ...prev, dateOrder: value }))
          }
          onSortOrderByAlphabetChange={(value) =>
            setSortConfig((prev) => ({ ...prev, alphabetOrder: value }))
          }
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
