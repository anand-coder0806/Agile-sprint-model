import React from "react";
import TodoCard from "./TodoCard";
import EmptyState from "./EmptyState";

function TodoList({ todos, refresh }) {
  if (todos.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="row mt-4">
      {todos.map((todo) => (
        <div
          className="col-lg-4 col-md-6 mb-4"
          key={todo.id}
        >
          <TodoCard
            todo={todo}
            refresh={refresh}
          />
        </div>
      ))}
    </div>
  );
}

export default TodoList;