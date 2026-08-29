import React from "react";

type TodoInputProps = {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
};

function TodoInput({ value, onChange, onAdd }: TodoInputProps) {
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
      <button onClick={onAdd}>Add</button>
    </div>
  );
}

export default TodoInput;
