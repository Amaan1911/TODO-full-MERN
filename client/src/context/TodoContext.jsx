import React, { createContext, useState, useEffect } from "react";
import API from "../axios";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await API.get("/todos");
      setTodos(res.data || []);
    } catch (err) {
      console.error("Fetch todos error:", err);
    } finally {
      setLoading(false);
    }
  }

  async function createTodo(text) {
    if (!text.trim()) return;
    try {
      const res = await API.post("/todos", { text });
      setTodos((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Create todo error:", err);
    }
  }

  async function toggleTodo(id) {
    try {
      const res = await API.patch(`/todos/${id}`);
      setTodos((prev) => {
        const updated = [];
        for (let i = 0; i < prev.length; i++) {
          updated.push(prev[i]._id === id ? res.data : prev[i]);
        }
        return updated;
      });
    } catch (err) {
      console.error("Toggle todo error:", err);
    }
  }

  async function updateTodo(id, newText) {
    try {
      const res = await API.put(`/todos/${id}`, { text: newText });
      setTodos((prev) => {
        const updated = [];
        for (let i = 0; i < prev.length; i++) {
          updated.push(prev[i]._id === id ? res.data : prev[i]);
        }
        return updated;
      });
    } catch (err) {
      console.error("Update todo error:", err);
    }
  }

  async function deleteTodo(id) {
    try {
      await API.delete(`/todos/${id}`);
      const filtered = [];
      for (let i = 0; i < todos.length; i++) {
        if (todos[i]._id !== id) filtered.push(todos[i]);
      }
      setTodos(filtered);
    } catch (err) {
      console.error("Delete todo error:", err);
    }
  }

  useEffect(() => {
    if (token) fetchTodos();
  }, [token]);

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        createTodo,
        toggleTodo,
        updateTodo,
        deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
