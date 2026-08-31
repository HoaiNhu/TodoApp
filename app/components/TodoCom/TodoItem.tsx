import React from "react";
import type { Todo } from "@/app/models/TodoModels/TodoModel";

type TodoItemProps = {
  todo: Todo;
  isEditing: boolean;
  editedContent: string;
  onEditContentChange: (value: string) => void;
  onToggleComplete: (id: number) => void;
  onStartEdit: (todo: Todo) => void;
  onSaveEdit: (id: number) => void;
  onCancelEdit: () => void;
  onDelete: (id: number) => void;
};

function TodoItem({
  todo,
  isEditing,
  editedContent,
  onEditContentChange,
  onToggleComplete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoItemProps) {
  return (
    <div>
      {isEditing ? (
        <input
          value={editedContent}
          onChange={(e) => onEditContentChange(e.target.value)}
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

      <button onClick={() => onToggleComplete(todo.id)}>Check</button>
      <button onClick={() => onStartEdit(todo)}>Edit</button>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
}

export default TodoItem;
