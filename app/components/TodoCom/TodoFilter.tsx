import React from "react";

type TodoFilterProps = {
  filter: "all" | "active" | "completed";
  onFilterChange: (value: "all" | "active" | "completed") => void;
  onClearAll: () => void;
};

function TodoFilter({ filter, onFilterChange, onClearAll }: TodoFilterProps) {
  return (
    <div>
      <div>
        <select
          value={filter}
          onChange={(e) =>
            onFilterChange(e.target.value as "all" | "active" | "completed")
          }
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={onClearAll}>Clear All</button>
      </div>
    </div>
  );
}

export default TodoFilter;
