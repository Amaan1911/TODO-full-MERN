import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, loading } = useContext(TodoContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600 text-lg">Loading your todos...</span>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No todos yet</h3>
        <p className="text-gray-500">Add your first todo above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 animate-fade-in">
      {todos.map((todo, index) => (
        <div
          key={todo._id}
          className="animate-slide-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <TodoItem todo={todo} />
        </div>
      ))}
    </div>
  );
}
