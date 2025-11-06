import React, { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, updateTodo } = useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [loading, setLoading] = useState(false);

  async function handleToggle() {
    setLoading(true);
    try {
      await toggleTodo(todo._id);
    } catch (error) {
      console.error("Error toggling todo:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit() {
    if (editText.trim() !== "" && editText !== todo.text) {
      setLoading(true);
      try {
        await updateTodo(todo._id, editText.trim());
        setIsEditing(false);
      } catch (error) {
        console.error("Error updating todo:", error);
      } finally {
        setLoading(false);
      }
    } else {
      setIsEditing(false);
    }
  }

  async function handleDelete() {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setLoading(true);
      try {
        await deleteTodo(todo._id);
      } catch (error) {
        console.error("Error deleting todo:", error);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-200 mb-3 transform transition-all duration-200 hover:shadow-md hover:scale-[1.02]">
      <div className="flex items-center flex-1">
        <input
          type="checkbox"
          checked={!!todo.done}
          onChange={handleToggle}
          disabled={loading}
          className="w-5 h-5 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2 disabled:opacity-50"
        />
        {isEditing ? ( 
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleEdit()}
            onBlur={handleEdit}
            className="ml-3 flex-1 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            autoFocus
          />
        ) : (
          <span
            className={`ml-3 flex-1 transition-all duration-200 ${
              todo.done
                ? "line-through text-gray-500"
                : "text-gray-800"
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleEdit}
              disabled={loading}
              className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors duration-200 disabled:opacity-50"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              disabled={loading}
              className="px-3 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              disabled={loading}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 transform hover:scale-105"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors duration-200 disabled:opacity-50 transform hover:scale-105"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
