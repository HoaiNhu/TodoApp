import React from "react";
import type { Todo } from "@/app/models/TodoModels/TodoModel";
import ButtonCom from "../ButtonCom/ButtonCom";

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
        <>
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
          <ButtonCom
            disabled={!editedContent.trim()}
            onClick={() => onSaveEdit(todo.id)}
          >
            Save
          </ButtonCom>
          <ButtonCom onClick={onCancelEdit}>Cancel</ButtonCom>
        </>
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

      <ButtonCom onClick={() => onToggleComplete(todo.id)}>Check</ButtonCom>
      <ButtonCom onClick={() => onStartEdit(todo)}>Edit</ButtonCom>
      <ButtonCom onClick={() => onDelete(todo.id)}>Delete</ButtonCom>
    </div>
  );
}

export default TodoItem;
