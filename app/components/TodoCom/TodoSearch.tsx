import React from "react";
type TodoSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

function TodoSearch({ query, onQueryChange }: TodoSearchProps) {
  return (
    <div>
      <input
        type="text"
        placeholder="Tìm kiếm todo..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
    </div>
  );
}

export default TodoSearch;
