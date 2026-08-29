import React from "react";
import type { Todo } from "@/app/models/TodoModels/TodoModel";

type TodoListProps = {
  todos: Todo[];
  editingTodo: Todo | null;
  editedContent: string;
  onEditingTodoChange: (value: string) => void;
  onDelete: (id: number) => void;
  onComplete: (id: number) => void;
  onStartEditing: (todo: Todo) => void;
  onSaveEdit: (id: number) => void;
  onCancelEdit: () => void;
};

function TodoList({
  todos,
  editingTodo,
  editedContent,
  onEditingTodoChange,
  onDelete,
  onComplete,
  onStartEditing,
  onSaveEdit,
  onCancelEdit,
}: TodoListProps) {
  return (
    <div>
      <div>
        {todos.map((todo) => (
          <div key={todo.id}>
            {editingTodo?.id === todo.id ? (
              <input
                value={editedContent}
                onChange={(e) => onEditingTodoChange(e.target.value)}
                onBlur={() => onSaveEdit(todo.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSaveEdit(todo.id);
                  if (e.key === "Escape") onCancelEdit();
                }}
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
            <button onClick={() => onComplete(todo.id)}>Check</button>
            <button onClick={() => onStartEditing(todo)}>Edit</button>
            <button onClick={() => onDelete(todo.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
