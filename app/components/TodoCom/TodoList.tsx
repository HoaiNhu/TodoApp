import React from "react";
import type { Todo } from "@/app/models/TodoModels/TodoModel";
import TodoItem from "./TodoItem";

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
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editingTodo?.id === todo.id}
          editedContent={editedContent}
          onEditContentChange={onEditingTodoChange}
          onToggleComplete={onComplete}
          onStartEdit={onStartEditing}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TodoList;
