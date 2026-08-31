import React from "react";

type TodoInputProps = {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
  disabled?: boolean;
};

function TodoInput({ value, onChange, onAdd, disabled }: TodoInputProps) {
  return (
    <div>
      <input
        placeholder="Enter todo..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onAdd();
          if (e.key === "Escape") onChange("");
        }}
      />
      <button onClick={onAdd} disabled={disabled}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;
