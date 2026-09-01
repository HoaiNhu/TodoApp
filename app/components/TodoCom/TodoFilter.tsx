import React from "react";

type TodoFilterProps = {
  filter: "all" | "active" | "completed";
  onFilterChange: (value: "all" | "active" | "completed") => void;
  onClearAll: () => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (value: "asc" | "desc") => void;
};

function TodoFilter({
  filter,
  onFilterChange,
  onClearAll,
  sortOrder,
  onSortOrderChange,
}: TodoFilterProps) {
  return (
    <div>
      <div>
        <label>Filter:</label>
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
      </div>
      <div>
        <label>
          Sort Order:
          <select
            value={sortOrder}
            onChange={(e) =>
              onSortOrderChange(e.target.value as "asc" | "desc")
            }
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>
      <button onClick={onClearAll}>Clear All</button>
    </div>
  );
}

export default TodoFilter;
