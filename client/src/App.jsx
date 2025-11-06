import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import Login from "./components/Login";
import Register from "./components/Register";
import LogoutButton from "./components/LogoutButton";
import TodoForm from "./components/TofoForm";
import TodoList from "./components/TodoList";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function TodoApp() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
        <LogoutButton />
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 animate-fade-in">
            My Todo App
          </h1>
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:shadow-3xl">
            <TodoForm />
            <TodoList />
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/todos"
          element={
            <ProtectedRoute>
              <TodoApp />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
