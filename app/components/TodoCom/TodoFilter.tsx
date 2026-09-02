import React from "react";

type TodoFilterProps = {
  filter: "all" | "active" | "completed";
  onFilterChange: (value: "all" | "active" | "completed") => void;
  onClearAll: () => void;
  sortMode: "date" | "alphabet";
  onSortModeChange: (value: "date" | "alphabet") => void;
  dateOrder: "new" | "old";
  alphabetOrder: "asc" | "desc";
  onSortOrderByAlphabetChange: (value: "asc" | "desc") => void;
  onSortOrderbyDateChange: (value: "new" | "old") => void;
};

function TodoFilter({
  filter,
  onFilterChange,
  onClearAll,
  sortMode,
  onSortModeChange,
  dateOrder,
  alphabetOrder,
  onSortOrderByAlphabetChange,
  onSortOrderbyDateChange,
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
        <label>Sort Mode:</label>
        <select
          value={sortMode}
          onChange={(e) =>
            onSortModeChange(e.target.value as "date" | "alphabet")
          }
        >
          <option value="date">Date</option>
          <option value="alphabet">Alphabet</option>
        </select>
      </div>

      {sortMode === "date" && (
        <div>
          <label>Sort By Date:</label>
          <select
            value={dateOrder}
            onChange={(e) =>
              onSortOrderbyDateChange(e.target.value as "new" | "old")
            }
          >
            <option value="new">Newest First</option>
            <option value="old">Oldest First</option>
          </select>
        </div>
      )}

      {sortMode === "alphabet" && (
        <div>
          <label>Sort By Alphabet:</label>
          <select
            value={alphabetOrder}
            onChange={(e) =>
              onSortOrderByAlphabetChange(e.target.value as "asc" | "desc")
            }
          >
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </div>
      )}
      <button onClick={onClearAll}>Clear All</button>
    </div>
  );
}

export default TodoFilter;
